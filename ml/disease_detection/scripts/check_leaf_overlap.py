from pathlib import Path
import csv


BASE_DIR = Path(__file__).resolve().parents[1]

RAW_DIR = BASE_DIR / "dataset" / "raw" / "PlantVillage-Dataset" / "raw" / "color"
LEAFMAP_DIR = (
    BASE_DIR
    / "dataset"
    / "raw"
    / "PlantVillage-Dataset"
    / "leaf_grouping"
    / "filtered_leafmaps"
)

SELECTED_CLASSES = [
    "Tomato___healthy.csv",
    "Tomato___Early_blight.csv",
    "Tomato___Late_blight.csv",
    "Tomato___Bacterial_spot.csv",
    "Tomato___Leaf_Mold.csv",
    "Tomato___Septoria_leaf_spot.csv",
    "Tomato___Target_Spot.csv",
    "Tomato___Tomato_Yellow_Leaf_Curl_Virus.csv",
    "Potato___healthy.csv",
    "Potato___Early_blight.csv",
    "Potato___Late_blight.csv",
    "Soybean___healthy.csv",
]


def build_raw_index():
    """
    Build an index using the original PlantVillage filename
    after the UUID prefix.

    Example:
        UUID___RS_HL 0105.JPG
        ->
        RS_HL 0105.JPG
    """

    raw_index = {}

    print("Indexing raw images...")

    for class_dir in RAW_DIR.iterdir():
        if not class_dir.is_dir():
            continue

        for image_path in class_dir.iterdir():
            if not image_path.is_file():
                continue

            filename = image_path.name

            if "___" in filename:
                original_name = filename.split("___", 1)[1]
            else:
                original_name = filename

            raw_index.setdefault(original_name, []).append(image_path)

    return raw_index


def check_csv(csv_name, raw_index):
    csv_path = LEAFMAP_DIR / csv_name

    print()
    print("=" * 70)
    print(csv_name)
    print("=" * 70)

    if not csv_path.exists():
        print("CSV NOT FOUND")
        return {
            "rows": 0,
            "matched": 0,
            "missing": 0,
            "ambiguous": 0,
        }

    rows = []

    with open(csv_path, "r", encoding="utf-8-sig", newline="") as file:
        reader = csv.DictReader(file)

        for row in reader:
            rows.append(row)

    matched = 0
    missing = 0
    ambiguous = 0

    missing_names = []
    ambiguous_names = []

    for row in rows:
        filename = row["File Name"].strip()

        matches = raw_index.get(filename, [])

        if len(matches) == 1:
            matched += 1

        elif len(matches) == 0:
            missing += 1
            missing_names.append(filename)

        else:
            ambiguous += 1
            ambiguous_names.append(filename)

    print(f"CSV rows           : {len(rows)}")
    print(f"Raw matches        : {matched}")
    print(f"Missing            : {missing}")
    print(f"Ambiguous          : {ambiguous}")

    if missing_names:
        print()
        print("First missing filenames:")

        for name in missing_names[:10]:
            print(f"  {name}")

    if ambiguous_names:
        print()
        print("First ambiguous filenames:")

        for name in ambiguous_names[:10]:
            print(f"  {name}")

    return {
        "rows": len(rows),
        "matched": matched,
        "missing": missing,
        "ambiguous": ambiguous,
    }


def main():
    print("=" * 70)
    print("PlantVillage Leaf-Map → Raw Image Mapping Verification")
    print("=" * 70)

    print()
    print(f"Raw directory:")
    print(RAW_DIR)

    print()
    print(f"Leaf-map directory:")
    print(LEAFMAP_DIR)

    raw_index = build_raw_index()

    print(f"Raw images indexed: {sum(len(v) for v in raw_index.values())}")
    print(f"Unique original filenames: {len(raw_index)}")

    results = []

    for csv_name in SELECTED_CLASSES:
        result = check_csv(csv_name, raw_index)
        results.append((csv_name, result))

    print()
    print("=" * 70)
    print("FINAL SUMMARY")
    print("=" * 70)

    total_rows = 0
    total_matched = 0
    total_missing = 0
    total_ambiguous = 0

    for csv_name, result in results:
        total_rows += result["rows"]
        total_matched += result["matched"]
        total_missing += result["missing"]
        total_ambiguous += result["ambiguous"]

        print(
            f"{csv_name:<50} "
            f"{result['matched']:>5}/{result['rows']:<5}"
        )

    print()
    print(f"Total leaf-map rows : {total_rows}")
    print(f"Total matched       : {total_matched}")
    print(f"Total missing       : {total_missing}")
    print(f"Total ambiguous     : {total_ambiguous}")

    print()

    if (
        total_matched == total_rows
        and total_missing == 0
        and total_ambiguous == 0
    ):
        print("SUCCESS")
        print("All selected leaf-map entries map to exactly one raw image.")
        print()
        print("Next:")
        print("4D-2D — Prepare Official Leaf-Grouped Test Dataset")
    else:
        print("MAPPING VERIFICATION FAILED")
        print("Do NOT create the test dataset yet.")


if __name__ == "__main__":
    main()