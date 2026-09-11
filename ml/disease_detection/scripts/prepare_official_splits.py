from pathlib import Path
import shutil
import urllib.request
import json
import random


BASE_DIR = Path(__file__).resolve().parents[1]

DATASET_ROOT = (
    BASE_DIR
    / "dataset"
    / "raw"
    / "PlantVillage-Dataset"
)

RAW_DIR = DATASET_ROOT / "raw" / "color"

TRAIN_FILE = BASE_DIR / "dataset" / "official_color_train.txt"
TEST_FILE = BASE_DIR / "dataset" / "official_color_test.txt"

TRAIN_DIR = BASE_DIR / "dataset" / "train"
VAL_DIR = BASE_DIR / "dataset" / "validation"
TEST_DIR = BASE_DIR / "dataset" / "test"

STATS_FILE = BASE_DIR / "config" / "official_dataset_statistics.json"

TRAIN_URL = (
    "https://huggingface.co/datasets/mohanty/PlantVillage/"
    "resolve/main/splits/color_train.txt"
)

TEST_URL = (
    "https://huggingface.co/datasets/mohanty/PlantVillage/"
    "resolve/main/splits/color_test.txt"
)

CLASSES_FILE = BASE_DIR / "config" / "classes.json"

VALID_EXTENSIONS = {
    ".jpg",
    ".jpeg",
    ".png",
    ".JPG",
    ".JPEG",
    ".PNG",
}

VALIDATION_RATIO = 0.15
RANDOM_SEED = 42


def download_file(url, destination):
    if destination.exists():
        print(f"Already exists: {destination.name}")
        return

    print(f"Downloading: {destination.name}")

    urllib.request.urlretrieve(url, destination)

    print(f"Downloaded: {destination.name}")


def load_selected_classes():
    with open(CLASSES_FILE, "r", encoding="utf-8") as file:
        config = json.load(file)

    return {
        item["dataset_label"]
        for item in config["classes"]
    }


def read_split_file(path):
    with open(path, "r", encoding="utf-8") as file:
        return [
            line.strip()
            for line in file
            if line.strip()
        ]


def build_raw_index():
    """
    Map the exact relative dataset path to the local raw image.

    Example:

    raw/color/Tomato___healthy/UUID___RS_HL 0105.JPG
    """

    index = {}

    print("Indexing local raw images...")

    for class_dir in RAW_DIR.iterdir():

        if not class_dir.is_dir():
            continue

        for image_path in class_dir.iterdir():

            if not image_path.is_file():
                continue

            if image_path.suffix not in VALID_EXTENSIONS:
                continue

            relative_path = image_path.relative_to(DATASET_ROOT)

            key = str(relative_path).replace("\\", "/")

            index[key] = image_path

    print(f"Local raw images indexed: {len(index)}")

    return index


def class_from_split_path(relative_path):
    parts = relative_path.replace("\\", "/").split("/")

    if len(parts) < 4:
        return None

    return parts[2]


def make_folder_name(class_name, class_config):
    for item in class_config:

        if item["dataset_label"] == class_name:

            return (
                f"{item['id']:02d}_"
                f"{item['crop']}_"
                f"{item['disease']}"
                .replace(" ", "_")
                .replace("/", "_")
            )

    raise ValueError(
        f"Class not found in config: {class_name}"
    )


def clean_directory(path):
    if path.exists():
        print(f"Cleaning: {path}")

        for item in path.iterdir():

            if item.is_dir():
                shutil.rmtree(item)

            else:
                item.unlink()

    path.mkdir(parents=True, exist_ok=True)


def copy_image(source, destination):
    destination.parent.mkdir(
        parents=True,
        exist_ok=True
    )

    shutil.copy2(source, destination)


def prepare_test(
    split_entries,
    selected_classes,
    raw_index,
    class_config
):

    stats = {
        "images": 0,
        "missing": 0,
        "classes": {},
    }

    for entry in split_entries:

        class_name = class_from_split_path(entry)

        if class_name not in selected_classes:
            continue

        source = raw_index.get(entry)

        if source is None:
            stats["missing"] += 1
            continue

        folder_name = make_folder_name(
            class_name,
            class_config
        )

        destination = (
            TEST_DIR
            / folder_name
            / source.name
        )

        copy_image(source, destination)

        stats["images"] += 1

        stats["classes"].setdefault(
            folder_name,
            0
        )

        stats["classes"][folder_name] += 1

    return stats


def prepare_train_validation(
    split_entries,
    selected_classes,
    raw_index,
    class_config
):

    grouped = {}

    for entry in split_entries:

        class_name = class_from_split_path(entry)

        if class_name not in selected_classes:
            continue

        source = raw_index.get(entry)

        if source is None:
            continue

        grouped.setdefault(
            class_name,
            []
        ).append(source)

    train_stats = {}
    val_stats = {}

    random.seed(RANDOM_SEED)

    for class_name, images in grouped.items():

        random.shuffle(images)

        validation_count = int(
            len(images) * VALIDATION_RATIO
        )

        validation_images = images[
            :validation_count
        ]

        train_images = images[
            validation_count:
        ]

        folder_name = make_folder_name(
            class_name,
            class_config
        )

        train_class_dir = TRAIN_DIR / folder_name
        val_class_dir = VAL_DIR / folder_name

        train_class_dir.mkdir(
            parents=True,
            exist_ok=True
        )

        val_class_dir.mkdir(
            parents=True,
            exist_ok=True
        )

        for source in train_images:

            copy_image(
                source,
                train_class_dir / source.name
            )

        for source in validation_images:

            copy_image(
                source,
                val_class_dir / source.name
            )

        train_stats[folder_name] = len(
            train_images
        )

        val_stats[folder_name] = len(
            validation_images
        )

    return train_stats, val_stats


def main():

    print("=" * 70)
    print("PlantVillage Official Split Preparation")
    print("=" * 70)

    print()

    download_file(
        TRAIN_URL,
        TRAIN_FILE
    )

    download_file(
        TEST_URL,
        TEST_FILE
    )

    with open(
        CLASSES_FILE,
        "r",
        encoding="utf-8"
    ) as file:

        class_config = json.load(file)["classes"]

    selected_classes = load_selected_classes()

    print()
    print(
        f"Selected classes: "
        f"{len(selected_classes)}"
    )

    train_entries = read_split_file(
        TRAIN_FILE
    )

    test_entries = read_split_file(
        TEST_FILE
    )

    print(
        f"Official train entries: "
        f"{len(train_entries)}"
    )

    print(
        f"Official test entries : "
        f"{len(test_entries)}"
    )

    raw_index = build_raw_index()

    print()

    # IMPORTANT:
    # Replace the previously random splits.
    clean_directory(TRAIN_DIR)
    clean_directory(VAL_DIR)
    clean_directory(TEST_DIR)

    print()
    print("Preparing train + validation...")

    train_stats, val_stats = (
        prepare_train_validation(
            train_entries,
            selected_classes,
            raw_index,
            class_config
        )
    )

    print()
    print("Preparing official test...")

    test_stats = prepare_test(
        test_entries,
        selected_classes,
        raw_index,
        class_config
    )

    statistics = {
        "source": "PlantVillage",
        "split_source": "official Hugging Face color split",
        "validation_ratio": VALIDATION_RATIO,
        "random_seed": RANDOM_SEED,
        "selected_classes": len(selected_classes),
        "train": train_stats,
        "validation": val_stats,
        "test": test_stats["classes"],
        "test_missing": test_stats["missing"],
    }

    STATS_FILE.parent.mkdir(
        parents=True,
        exist_ok=True
    )

    with open(
        STATS_FILE,
        "w",
        encoding="utf-8"
    ) as file:

        json.dump(
            statistics,
            file,
            indent=2,
            ensure_ascii=False
        )

    print()
    print("=" * 70)
    print("OFFICIAL SPLIT PREPARATION COMPLETE")
    print("=" * 70)

    print()
    print(
        "Train images:",
        sum(train_stats.values())
    )

    print(
        "Validation images:",
        sum(val_stats.values())
    )

    print(
        "Test images:",
        test_stats["images"]
    )

    print(
        "Missing test images:",
        test_stats["missing"]
    )

    print()

    if test_stats["missing"] == 0:
        print("SUCCESS")
        print(
            "All selected official test images "
            "were found locally."
        )
    else:
        print("WARNING")
        print(
            "Some official test images "
            "were not found locally."
        )


if __name__ == "__main__":
    main()