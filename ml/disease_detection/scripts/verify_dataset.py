from pathlib import Path
import json
from collections import Counter

# ---------------------------------------------------------
# PATHS
# ---------------------------------------------------------

BASE_DIR = Path(__file__).resolve().parents[1]

TRAIN_DIR = BASE_DIR / "dataset" / "train"
VAL_DIR = BASE_DIR / "dataset" / "validation"
CONFIG_DIR = BASE_DIR / "config"
CLASSES_FILE = CONFIG_DIR / "classes.json"

EXPECTED_CLASSES = 17


# ---------------------------------------------------------
# HELPERS
# ---------------------------------------------------------

def count_images(directory):
    counts = Counter()

    if not directory.exists():
        return counts

    for class_dir in sorted(directory.iterdir()):
        if not class_dir.is_dir():
            continue

        count = sum(
            1
            for file in class_dir.iterdir()
            if file.is_file()
            and file.suffix.lower() in {".jpg", ".jpeg", ".png", ".bmp", ".webp"}
        )

        counts[class_dir.name] = count

    return counts


def print_distribution(title, counts):
    print()
    print("=" * 70)
    print(title)
    print("=" * 70)

    if not counts:
        print("No classes found.")
        return

    total = sum(counts.values())

    for class_name, count in counts.items():
        percentage = (count / total * 100) if total else 0
        print(f"{class_name:<55} {count:>6} ({percentage:>6.2f}%)")

    print("-" * 70)
    print(f"{'TOTAL':<55} {total:>6}")


# ---------------------------------------------------------
# LOAD EXPECTED CLASSES
# ---------------------------------------------------------

if not CLASSES_FILE.exists():
    raise FileNotFoundError(
        f"classes.json not found:\n{CLASSES_FILE}"
    )

with open(CLASSES_FILE, "r", encoding="utf-8") as file:
    class_config = json.load(file)

classes = class_config["classes"]

expected_folder_names = set()

for item in classes:
    dataset_label = item["dataset_label"]

    # Convert PlantVillage label to our prepared folder name
    folder_name = (
        f"{item['id']:02d}_"
        f"{dataset_label.replace('___', '_').replace(' ', '_')}"
    )

    expected_folder_names.add(folder_name)


# ---------------------------------------------------------
# COUNT DATA
# ---------------------------------------------------------

train_counts = count_images(TRAIN_DIR)
val_counts = count_images(VAL_DIR)

train_classes = set(train_counts.keys())
val_classes = set(val_counts.keys())

all_classes = train_classes | val_classes


# ---------------------------------------------------------
# BASIC VERIFICATION
# ---------------------------------------------------------

print()
print("=" * 70)
print("DISEASE DATASET VERIFICATION")
print("=" * 70)

print(f"Expected classes : {EXPECTED_CLASSES}")
print(f"Train classes    : {len(train_classes)}")
print(f"Validation classes: {len(val_classes)}")
print(f"Total classes    : {len(all_classes)}")


# ---------------------------------------------------------
# CLASS CHECK
# ---------------------------------------------------------

missing_train = expected_folder_names - train_classes
missing_val = expected_folder_names - val_classes
unexpected = all_classes - expected_folder_names

print()
print("=" * 70)
print("CLASS STRUCTURE CHECK")
print("=" * 70)

if not missing_train:
    print("✓ All expected classes exist in train")
else:
    print("✗ Missing train classes:")
    for item in sorted(missing_train):
        print("  -", item)

if not missing_val:
    print("✓ All expected classes exist in validation")
else:
    print("✗ Missing validation classes:")
    for item in sorted(missing_val):
        print("  -", item)

if not unexpected:
    print("✓ No unexpected classes found")
else:
    print("✗ Unexpected classes:")
    for item in sorted(unexpected):
        print("  -", item)


# ---------------------------------------------------------
# DISTRIBUTION
# ---------------------------------------------------------

print_distribution("TRAIN CLASS DISTRIBUTION", train_counts)
print_distribution("VALIDATION CLASS DISTRIBUTION", val_counts)


# ---------------------------------------------------------
# EMPTY CLASS CHECK
# ---------------------------------------------------------

empty_train = [
    name for name, count in train_counts.items()
    if count == 0
]

empty_val = [
    name for name, count in val_counts.items()
    if count == 0
]

print()
print("=" * 70)
print("EMPTY CLASS CHECK")
print("=" * 70)

if not empty_train:
    print("✓ No empty train classes")
else:
    print("✗ Empty train classes:")
    for item in empty_train:
        print("  -", item)

if not empty_val:
    print("✓ No empty validation classes")
else:
    print("✗ Empty validation classes:")
    for item in empty_val:
        print("  -", item)


# ---------------------------------------------------------
# BALANCE ANALYSIS
# ---------------------------------------------------------

train_values = list(train_counts.values())
val_values = list(val_counts.values())

print()
print("=" * 70)
print("CLASS BALANCE")
print("=" * 70)

if train_values:
    train_min = min(train_values)
    train_max = max(train_values)

    print(f"Train minimum : {train_min}")
    print(f"Train maximum : {train_max}")
    print(f"Train ratio   : {train_max / train_min:.2f}x")

if val_values:
    val_min = min(val_values)
    val_max = max(val_values)

    print(f"Validation minimum : {val_min}")
    print(f"Validation maximum : {val_max}")
    print(f"Validation ratio   : {val_max / val_min:.2f}x")


# ---------------------------------------------------------
# TOTALS
# ---------------------------------------------------------

train_total = sum(train_counts.values())
val_total = sum(val_counts.values())

print()
print("=" * 70)
print("DATASET TOTALS")
print("=" * 70)

print(f"Train images       : {train_total}")
print(f"Validation images  : {val_total}")
print(f"Combined images    : {train_total + val_total}")


# ---------------------------------------------------------
# SAVE VERIFICATION REPORT
# ---------------------------------------------------------

report = {
    "expected_classes": EXPECTED_CLASSES,
    "train_classes": len(train_classes),
    "validation_classes": len(val_classes),
    "train_images": train_total,
    "validation_images": val_total,
    "combined_images": train_total + val_total,
    "train_distribution": dict(train_counts),
    "validation_distribution": dict(val_counts),
    "missing_train_classes": sorted(missing_train),
    "missing_validation_classes": sorted(missing_val),
    "unexpected_classes": sorted(unexpected),
    "empty_train_classes": sorted(empty_train),
    "empty_validation_classes": sorted(empty_val),
}

REPORT_FILE = CONFIG_DIR / "dataset_verification.json"

with open(REPORT_FILE, "w", encoding="utf-8") as file:
    json.dump(report, file, indent=4)

print()
print("=" * 70)
print("VERIFICATION REPORT SAVED")
print("=" * 70)
print(REPORT_FILE)

print()
print("4D-2C DATASET VERIFICATION COMPLETE")
print("Next: 4D-2D — Official Leaf-Grouped Test Dataset")