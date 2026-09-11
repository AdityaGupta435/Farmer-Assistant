import csv
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parents[1]

LEAFMAP_DIR = (
    BASE_DIR
    / "dataset"
    / "raw"
    / "PlantVillage-Dataset"
    / "leaf_grouping"
    / "filtered_leafmaps"
)

files = [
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

print("=" * 70)
print("OFFICIAL LEAF MAP CHECK")
print("=" * 70)

for filename in files:

    file_path = LEAFMAP_DIR / filename

    if not file_path.exists():
        print(f"\n✗ MISSING: {filename}")
        continue

    with open(
        file_path,
        "r",
        encoding="utf-8-sig",
        newline=""
    ) as file:

        reader = csv.DictReader(file)
        rows = list(reader)

    print(f"\n{filename}")
    print(f"  Rows     : {len(rows)}")
    print(f"  Columns  : {reader.fieldnames}")

    if rows:
        print(f"  First row: {rows[0]}")

print()
print("=" * 70)
print("LEAF MAP CHECK COMPLETE")
print("=" * 70)