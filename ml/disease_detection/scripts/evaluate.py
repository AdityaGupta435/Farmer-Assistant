import csv
import json
import os

import torch
from torch.utils.data import DataLoader
from torchvision import datasets, transforms, models


# ============================================================
# PATHS
# ============================================================

BASE_DIR = os.path.dirname(
    os.path.dirname(
        os.path.abspath(__file__)
    )
)

TEST_DIR = os.path.join(
    BASE_DIR,
    "dataset",
    "test"
)

MODEL_DIR = os.path.join(
    BASE_DIR,
    "models"
)

CONFIG_DIR = os.path.join(
    BASE_DIR,
    "config"
)


# ============================================================
# CONFIG
# ============================================================

IMAGE_SIZE = 128
BATCH_SIZE = 8
NUM_WORKERS = 0

DEVICE = torch.device("cpu")

CLASSIFIER_PATH = os.path.join(
    MODEL_DIR,
    "disease_classifier_best.pth"
)


# ============================================================
# TRANSFORM
# ============================================================

transform = transforms.Compose([
    transforms.Resize(
        (IMAGE_SIZE, IMAGE_SIZE)
    ),
    transforms.ToTensor(),
    transforms.Normalize(
        mean=[0.485, 0.456, 0.406],
        std=[0.229, 0.224, 0.225]
    )
])


# ============================================================
# LOAD TEST DATASET
# ============================================================

print("=" * 70)
print("LOADING OFFICIAL TEST DATASET")
print("=" * 70)

test_dataset = datasets.ImageFolder(
    TEST_DIR,
    transform=transform
)

test_loader = DataLoader(
    test_dataset,
    batch_size=BATCH_SIZE,
    shuffle=False,
    num_workers=NUM_WORKERS,
    pin_memory=False
)

num_classes = len(test_dataset.classes)

print(f"Test images : {len(test_dataset)}")
print(f"Classes     : {num_classes}")


# ============================================================
# LOAD SQUEEZENET
# ============================================================

print("\nLoading SqueezeNet 1.1...")

weights = models.SqueezeNet1_1_Weights.DEFAULT

backbone = models.squeezenet1_1(
    weights=weights
)

backbone = backbone.to(DEVICE)
backbone.eval()

for param in backbone.parameters():
    param.requires_grad = False


# ============================================================
# LOAD CLASSIFIER
# ============================================================

print("Loading trained classifier...")

classifier = torch.nn.Linear(
    512,
    num_classes
)

classifier.load_state_dict(
    torch.load(
        CLASSIFIER_PATH,
        map_location=DEVICE,
        weights_only=True
    )
)

classifier = classifier.to(DEVICE)
classifier.eval()


# ============================================================
# CONFUSION MATRIX
# ============================================================

confusion_matrix = [
    [0 for _ in range(num_classes)]
    for _ in range(num_classes)
]


# ============================================================
# PREDICTION
# ============================================================

print("\n" + "=" * 70)
print("RUNNING OFFICIAL TEST")
print("=" * 70)

correct = 0
total = 0

all_predictions = []
all_labels = []


with torch.no_grad():

    for batch_index, (images, labels) in enumerate(
        test_loader
    ):

        images = images.to(DEVICE)
        labels = labels.to(DEVICE)

        features = backbone.features(
            images
        )

        features = torch.mean(
            features,
            dim=(2, 3)
        )

        outputs = classifier(
            features
        )

        predictions = outputs.argmax(
            dim=1
        )

        correct += (
            predictions == labels
        ).sum().item()

        total += labels.size(0)

        for true_label, predicted_label in zip(
            labels.cpu().tolist(),
            predictions.cpu().tolist()
        ):

            confusion_matrix[
                true_label
            ][predicted_label] += 1

            all_labels.append(
                true_label
            )

            all_predictions.append(
                predicted_label
            )

        processed = total

        if (
            batch_index % 50 == 0
            or processed == len(test_dataset)
        ):

            accuracy = (
                correct / total * 100
            )

            print(
                f"\rProcessed: "
                f"{processed}/{len(test_dataset)} "
                f"({processed / len(test_dataset) * 100:.1f}%) "
                f"Accuracy: {accuracy:.2f}%",
                end=""
            )


print("\n")


# ============================================================
# OVERALL ACCURACY
# ============================================================

overall_accuracy = (
    correct / total
)

print("=" * 70)
print("OFFICIAL TEST RESULT")
print("=" * 70)

print(
    f"Correct predictions : {correct}"
)

print(
    f"Total images        : {total}"
)

print(
    f"Test Accuracy       : "
    f"{overall_accuracy * 100:.2f}%"
)


# ============================================================
# PER-CLASS METRICS
# ============================================================

print("\n" + "=" * 70)
print("PER-CLASS RESULTS")
print("=" * 70)

class_results = []

for class_id, class_name in enumerate(
    test_dataset.classes
):

    true_positive = confusion_matrix[
        class_id
    ][class_id]

    actual_count = sum(
        confusion_matrix[class_id]
    )

    predicted_count = sum(
        confusion_matrix[row][class_id]
        for row in range(num_classes)
    )

    false_positive = (
        predicted_count - true_positive
    )

    false_negative = (
        actual_count - true_positive
    )

    if predicted_count > 0:

        precision = (
            true_positive /
            predicted_count
        )

    else:

        precision = 0.0


    if actual_count > 0:

        recall = (
            true_positive /
            actual_count
        )

    else:

        recall = 0.0


    if (
        precision + recall
    ) > 0:

        f1 = (
            2 *
            precision *
            recall /
            (precision + recall)
        )

    else:

        f1 = 0.0


    class_accuracy = (
        true_positive / actual_count
        if actual_count > 0
        else 0.0
    )


    class_results.append({
        "class_id": class_id,
        "class": class_name,
        "images": actual_count,
        "correct": true_positive,
        "accuracy": class_accuracy,
        "precision": precision,
        "recall": recall,
        "f1_score": f1
    })


    print(
        f"{class_id:02d} "
        f"{class_name:<55} "
        f"{class_accuracy * 100:6.2f}%"
    )


# ============================================================
# MACRO F1
# ============================================================

macro_precision = sum(
    item["precision"]
    for item in class_results
) / num_classes

macro_recall = sum(
    item["recall"]
    for item in class_results
) / num_classes

macro_f1 = sum(
    item["f1_score"]
    for item in class_results
) / num_classes


print("\n" + "=" * 70)

print(
    f"Macro Precision : "
    f"{macro_precision * 100:.2f}%"
)

print(
    f"Macro Recall    : "
    f"{macro_recall * 100:.2f}%"
)

print(
    f"Macro F1        : "
    f"{macro_f1 * 100:.2f}%"
)


# ============================================================
# SAVE RESULTS JSON
# ============================================================

results = {
    "model": "SqueezeNet 1.1 + Linear Classifier",
    "test_images": total,
    "correct_predictions": correct,
    "test_accuracy": overall_accuracy,
    "macro_precision": macro_precision,
    "macro_recall": macro_recall,
    "macro_f1": macro_f1,
    "classes": class_results
}


results_path = os.path.join(
    CONFIG_DIR,
    "official_test_results.json"
)

with open(
    results_path,
    "w",
    encoding="utf-8"
) as file:

    json.dump(
        results,
        file,
        indent=2
    )


# ============================================================
# SAVE CONFUSION MATRIX CSV
# ============================================================

matrix_path = os.path.join(
    CONFIG_DIR,
    "confusion_matrix.csv"
)

with open(
    matrix_path,
    "w",
    newline="",
    encoding="utf-8"
) as file:

    writer = csv.writer(file)

    writer.writerow(
        ["Actual / Predicted"]
        + test_dataset.classes
    )

    for class_id, row in enumerate(
        confusion_matrix
    ):

        writer.writerow(
            [test_dataset.classes[class_id]]
            + row
        )


# ============================================================
# COMPLETE
# ============================================================

print("\n" + "=" * 70)
print("EVALUATION COMPLETE")
print("=" * 70)

print(
    f"\nResults saved:"
)

print(results_path)

print(matrix_path)