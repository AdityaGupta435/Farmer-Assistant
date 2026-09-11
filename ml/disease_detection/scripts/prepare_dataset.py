from pathlib import Path
import json
import shutil
import random

from PIL import Image
from tqdm import tqdm


# ============================================================
# PATH CONFIGURATION
# ============================================================

BASE_DIR = Path(__file__).resolve().parents[1]

DATASET_ROOT = (
    BASE_DIR
    / "dataset"
    / "raw"
    / "PlantVillage-Dataset"
    / "raw"
    / "color"
)

OUTPUT_ROOT = BASE_DIR / "dataset"


# ============================================================
# CONFIG
# ============================================================

CONFIG_FILE = (
    BASE_DIR
    / "config"
    / "classes.json"
)

RANDOM_SEED = 42

VALIDATION_RATIO = 0.15

IMAGE_EXTENSIONS = {
    ".jpg",
    ".jpeg",
    ".png",
    ".JPG",
    ".JPEG",
    ".PNG",
}


# ============================================================
# LOAD CLASS CONFIG
# ============================================================

with open(
    CONFIG_FILE,
    "r",
    encoding="utf-8"
) as file:
    config = json.load(file)


CLASS_CONFIG = config["classes"]


ALLOWED_CLASSES = {
    item["dataset_label"]: item
    for item in CLASS_CONFIG
}


# ============================================================
# DISPLAY
# ============================================================

print("=" * 70)
print("OFFLINE FARMER ASSISTANT")
print("Disease Detection Dataset Preparation")
print("=" * 70)

print()
print("Dataset source:")
print(DATASET_ROOT)

print()
print("Selected ML classes:")
print(len(ALLOWED_CLASSES))


# ============================================================
# VERIFY DATASET ROOT
# ============================================================

if not DATASET_ROOT.exists():

    raise FileNotFoundError(
        f"\nDataset directory not found:\n"
        f"{DATASET_ROOT}"
    )


print("\nDataset directory found.")


# ============================================================
# FIND AVAILABLE CLASSES
# ============================================================

available_classes = {
    folder.name: folder
    for folder in DATASET_ROOT.iterdir()
    if folder.is_dir()
}


print("\nAvailable PlantVillage classes:")
print(f"Found: {len(available_classes)}")


# ============================================================
# VERIFY REQUIRED CLASSES
# ============================================================

missing_classes = [
    class_name
    for class_name in ALLOWED_CLASSES
    if class_name not in available_classes
]


if missing_classes:

    print("\nERROR")
    print("=" * 70)
    print("Required classes missing:")

    for class_name in missing_classes:
        print(" -", class_name)

    raise RuntimeError(
        "\nDataset verification failed."
    )


print(
    f"\nAll {len(ALLOWED_CLASSES)} required "
    "classes are available."
)


# ============================================================
# SHOW EXCLUDED CLASSES
# ============================================================

excluded_classes = [
    class_name
    for class_name in available_classes
    if class_name not in ALLOWED_CLASSES
]


print("\nClasses excluded from our model:")

for class_name in excluded_classes:
    print(" -", class_name)


# ============================================================
# CLEAN OLD OUTPUT
# ============================================================

for split in [
    "train",
    "validation",
    "test"
]:

    split_dir = OUTPUT_ROOT / split

    if split_dir.exists():

        print(
            f"\nRemoving old "
            f"{split} dataset..."
        )

        shutil.rmtree(split_dir)


# ============================================================
# CREATE OUTPUT DIRECTORIES
# ============================================================

for split in [
    "train",
    "validation",
    "test"
]:

    (
        OUTPUT_ROOT / split
    ).mkdir(
        parents=True,
        exist_ok=True
    )


# ============================================================
# RANDOM GENERATOR
# ============================================================

random.seed(RANDOM_SEED)


# ============================================================
# IMAGE VALIDATION
# ============================================================

def is_valid_image(
    image_path: Path
):

    if image_path.suffix not in IMAGE_EXTENSIONS:
        return False

    try:

        with Image.open(image_path) as image:

            image.verify()

        return True

    except Exception:

        return False


# ============================================================
# CLASS FOLDER NAME
# ============================================================

def create_class_folder_name(
    class_info
):

    class_id = class_info["id"]

    crop = class_info["crop"]

    disease = (
        class_info["disease"]
        .replace("/", "_")
        .replace(" ", "_")
    )

    return (
        f"{class_id:02d}_"
        f"{crop}_"
        f"{disease}"
    )


# ============================================================
# PROCESS DATASET
# ============================================================

total_images = 0

total_invalid = 0

class_statistics = []


for dataset_label, class_info in ALLOWED_CLASSES.items():

    source_dir = available_classes[
        dataset_label
    ]

    crop = class_info["crop"]

    disease = class_info["disease"]

    class_id = class_info["id"]


    print("\n" + "-" * 70)

    print(
        f"Class {class_id}: "
        f"{crop} - {disease}"
    )

    print(
        f"Source: {dataset_label}"
    )


    # --------------------------------------------------------
    # FIND IMAGES
    # --------------------------------------------------------

    images = []

    for file in source_dir.iterdir():

        if file.is_file():

            if is_valid_image(file):

                images.append(file)

            else:

                if file.suffix.lower() in {
                    ".jpg",
                    ".jpeg",
                    ".png",
                }:

                    total_invalid += 1


    images.sort()


    if len(images) == 0:

        print(
            "WARNING: No valid images found."
        )

        continue


    # --------------------------------------------------------
    # SHUFFLE DETERMINISTICALLY
    # --------------------------------------------------------

    random.shuffle(images)


    # --------------------------------------------------------
    # SPLIT
    # --------------------------------------------------------

    validation_count = max(
        1,
        int(
            len(images)
            * VALIDATION_RATIO
        )
    )


    validation_images = images[
        :validation_count
    ]

    train_images = images[
        validation_count:
    ]


    # --------------------------------------------------------
    # OUTPUT CLASS FOLDERS
    # --------------------------------------------------------

    class_folder_name = (
        create_class_folder_name(
            class_info
        )
    )


    train_dir = (
        OUTPUT_ROOT
        / "train"
        / class_folder_name
    )

    validation_dir = (
        OUTPUT_ROOT
        / "validation"
        / class_folder_name
    )

    test_dir = (
        OUTPUT_ROOT
        / "test"
        / class_folder_name
    )


    train_dir.mkdir(
        parents=True,
        exist_ok=True
    )

    validation_dir.mkdir(
        parents=True,
        exist_ok=True
    )

    test_dir.mkdir(
        parents=True,
        exist_ok=True
    )


    # --------------------------------------------------------
    # COPY TRAIN + VALIDATION
    # --------------------------------------------------------

    for index, image_path in enumerate(
        tqdm(
            train_images,
            desc="Train"
        )
    ):

        destination = (
            train_dir
            / f"{class_id:02d}_{index:06d}"
            f"{image_path.suffix.lower()}"
        )

        shutil.copy2(
            image_path,
            destination
        )


    for index, image_path in enumerate(
        tqdm(
            validation_images,
            desc="Validation"
        )
    ):

        destination = (
            validation_dir
            / f"{class_id:02d}_{index:06d}"
            f"{image_path.suffix.lower()}"
        )

        shutil.copy2(
            image_path,
            destination
        )


    # --------------------------------------------------------
    # TEST DATA
    #
    # IMPORTANT:
    # We do NOT create test data here from color images.
    #
    # PlantVillage's official leaf-grouped test split will
    # be prepared separately to avoid data leakage.
    # --------------------------------------------------------

    class_statistics.append(
        {
            "id": class_id,
            "crop": crop,
            "disease": disease,
            "dataset_label": dataset_label,
            "total_images": len(images),
            "train_images": len(train_images),
            "validation_images": len(
                validation_images
            ),
            "test_images": 0,
        }
    )


    total_images += len(images)


# ============================================================
# SAVE DATASET STATISTICS
# ============================================================

statistics_file = (
    BASE_DIR
    / "config"
    / "dataset_statistics.json"
)


statistics = {
    "dataset": "PlantVillage",
    "source": str(DATASET_ROOT),
    "number_of_classes": len(
        ALLOWED_CLASSES
    ),
    "random_seed": RANDOM_SEED,
    "validation_ratio": VALIDATION_RATIO,
    "total_images": total_images,
    "invalid_images": total_invalid,
    "classes": class_statistics,
}


with open(
    statistics_file,
    "w",
    encoding="utf-8"
) as file:

    json.dump(
        statistics,
        file,
        indent=2,
        ensure_ascii=False
    )


# ============================================================
# FINAL SUMMARY
# ============================================================

print("\n")
print("=" * 70)
print("DATASET PREPARATION FINISHED")
print("=" * 70)

print(
    f"\nClasses selected : "
    f"{len(ALLOWED_CLASSES)}"
)

print(
    f"Images processed : "
    f"{total_images}"
)

print(
    f"Invalid images   : "
    f"{total_invalid}"
)

print("\nCreated:")

print(
    " - dataset/train/"
)

print(
    " - dataset/validation/"
)

print(
    " - config/dataset_statistics.json"
)

print("\nIMPORTANT:")
print(
    "Test dataset will be prepared separately "
    "using leaf-grouped data."
)

print("\nNext:")
print(
    "4D-2C — Dataset Verification & Class Balance"
)

print("=" * 70)