import json
import os
import time

import torch
import torch.nn as nn
from torch.utils.data import DataLoader, TensorDataset
from torchvision import datasets, transforms, models


# ============================================================
# CONFIG
# ============================================================

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

TRAIN_DIR = os.path.join(BASE_DIR, "dataset", "train")
VAL_DIR = os.path.join(BASE_DIR, "dataset", "validation")

MODEL_DIR = os.path.join(BASE_DIR, "models")
CONFIG_DIR = os.path.join(BASE_DIR, "config")

os.makedirs(MODEL_DIR, exist_ok=True)
os.makedirs(CONFIG_DIR, exist_ok=True)

IMAGE_SIZE = 128
BATCH_SIZE = 8
FEATURE_BATCH_SIZE = 8

EPOCHS = 15
LEARNING_RATE = 0.001

NUM_WORKERS = 0

DEVICE = torch.device("cpu")


# ============================================================
# TRANSFORMS
# ============================================================

transform = transforms.Compose([
    transforms.Resize((IMAGE_SIZE, IMAGE_SIZE)),
    transforms.ToTensor(),
    transforms.Normalize(
        mean=[0.485, 0.456, 0.406],
        std=[0.229, 0.224, 0.225]
    )
])


# ============================================================
# DATASET
# ============================================================

print("=" * 70)
print("LOADING DATASET")
print("=" * 70)

train_dataset = datasets.ImageFolder(
    TRAIN_DIR,
    transform=transform
)

val_dataset = datasets.ImageFolder(
    VAL_DIR,
    transform=transform
)

num_classes = len(train_dataset.classes)

print(f"Classes      : {num_classes}")
print(f"Train images : {len(train_dataset)}")
print(f"Val images   : {len(val_dataset)}")

print("\nClasses:")

for idx, name in enumerate(train_dataset.classes):
    print(f"{idx:02d} {name}")


# ============================================================
# DATA LOADERS
# ============================================================

train_loader = DataLoader(
    train_dataset,
    batch_size=FEATURE_BATCH_SIZE,
    shuffle=False,
    num_workers=NUM_WORKERS,
    pin_memory=False
)

val_loader = DataLoader(
    val_dataset,
    batch_size=FEATURE_BATCH_SIZE,
    shuffle=False,
    num_workers=NUM_WORKERS,
    pin_memory=False
)


# ============================================================
# LOAD PRETRAINED SQUEEZENET
# ============================================================

print("\n" + "=" * 70)
print("LOADING LIGHTWEIGHT MODEL")
print("=" * 70)

weights = models.SqueezeNet1_1_Weights.DEFAULT

model = models.squeezenet1_1(
    weights=weights
)

model = model.to(DEVICE)

# Freeze CNN completely
for param in model.features.parameters():
    param.requires_grad = False

model.eval()

print("Model: SqueezeNet 1.1")
print("Backbone: FROZEN")
print("Device:", DEVICE)


# ============================================================
# FEATURE EXTRACTOR
# ============================================================

@torch.no_grad()
def extract_features(loader, name):

    features_list = []
    labels_list = []

    total = len(loader.dataset)
    processed = 0

    start_time = time.time()

    print(f"\nExtracting {name} features...")

    for images, labels in loader:

        images = images.to(DEVICE)

        features = model.features(images)

        # Global average pooling
        features = torch.mean(features, dim=(2, 3))

        features_list.append(
            features.cpu()
        )

        labels_list.append(
            labels.cpu()
        )

        processed += images.size(0)

        elapsed = time.time() - start_time

        if processed % 100 == 0 or processed == total:
            print(
                f"\rProcessed: {processed}/{total} "
                f"({processed / total * 100:.1f}%) "
                f"Time: {elapsed / 60:.1f} min",
                end=""
            )

    print()

    features = torch.cat(features_list)
    labels = torch.cat(labels_list)

    return features, labels


# ============================================================
# EXTRACT FEATURES
# ============================================================

print("\n" + "=" * 70)
print("FEATURE EXTRACTION")
print("=" * 70)

train_features, train_labels = extract_features(
    train_loader,
    "TRAIN"
)

val_features, val_labels = extract_features(
    val_loader,
    "VALIDATION"
)

print("\nFeature shape:")
print("Train:", train_features.shape)
print("Val  :", val_features.shape)


# ============================================================
# SAVE FEATURE CACHE
# ============================================================

train_cache = os.path.join(
    MODEL_DIR,
    "train_features.pt"
)

val_cache = os.path.join(
    MODEL_DIR,
    "val_features.pt"
)

torch.save(
    {
        "features": train_features,
        "labels": train_labels
    },
    train_cache
)

torch.save(
    {
        "features": val_features,
        "labels": val_labels
    },
    val_cache
)

print("\nFeature cache saved.")


# ============================================================
# CLASS WEIGHTS
# ============================================================

print("\nCalculating class weights...")

class_counts = torch.bincount(
    train_labels,
    minlength=num_classes
).float()

class_weights = class_counts.sum() / (
    num_classes * class_counts.clamp(min=1)
)

class_weights = class_weights.to(DEVICE)


# ============================================================
# CLASSIFIER
# ============================================================

feature_size = train_features.shape[1]

classifier = nn.Linear(
    feature_size,
    num_classes
).to(DEVICE)


# ============================================================
# LOSS + OPTIMIZER
# ============================================================

criterion = nn.CrossEntropyLoss(
    weight=class_weights
)

optimizer = torch.optim.AdamW(
    classifier.parameters(),
    lr=LEARNING_RATE,
    weight_decay=0.0001
)


# ============================================================
# FEATURE DATA LOADERS
# ============================================================

train_feature_dataset = TensorDataset(
    train_features,
    train_labels
)

val_feature_dataset = TensorDataset(
    val_features,
    val_labels
)

train_feature_loader = DataLoader(
    train_feature_dataset,
    batch_size=64,
    shuffle=True,
    num_workers=0
)

val_feature_loader = DataLoader(
    val_feature_dataset,
    batch_size=64,
    shuffle=False,
    num_workers=0
)


# ============================================================
# TRAINING
# ============================================================

print("\n" + "=" * 70)
print("STARTING CLASSIFIER TRAINING")
print("=" * 70)

best_accuracy = 0.0

history = []


for epoch in range(EPOCHS):

    epoch_start = time.time()

    # --------------------------------------------------------
    # TRAIN
    # --------------------------------------------------------

    classifier.train()

    running_loss = 0.0
    correct = 0
    total = 0

    for features, labels in train_feature_loader:

        features = features.to(DEVICE)
        labels = labels.to(DEVICE)

        optimizer.zero_grad()

        outputs = classifier(features)

        loss = criterion(
            outputs,
            labels
        )

        loss.backward()

        optimizer.step()

        running_loss += (
            loss.item() * labels.size(0)
        )

        predictions = outputs.argmax(dim=1)

        correct += (
            predictions == labels
        ).sum().item()

        total += labels.size(0)

    train_loss = running_loss / total
    train_accuracy = correct / total


    # --------------------------------------------------------
    # VALIDATION
    # --------------------------------------------------------

    classifier.eval()

    val_loss_total = 0.0
    val_correct = 0
    val_total = 0

    with torch.no_grad():

        for features, labels in val_feature_loader:

            features = features.to(DEVICE)
            labels = labels.to(DEVICE)

            outputs = classifier(features)

            loss = criterion(
                outputs,
                labels
            )

            val_loss_total += (
                loss.item() * labels.size(0)
            )

            predictions = outputs.argmax(dim=1)

            val_correct += (
                predictions == labels
            ).sum().item()

            val_total += labels.size(0)

    val_loss = val_loss_total / val_total
    val_accuracy = val_correct / val_total


    elapsed = time.time() - epoch_start


    print(
        f"\nEpoch {epoch + 1}/{EPOCHS}"
    )

    print(
        f"Train Loss: {train_loss:.4f}"
    )

    print(
        f"Train Accuracy: {train_accuracy * 100:.2f}%"
    )

    print(
        f"Val Loss: {val_loss:.4f}"
    )

    print(
        f"Val Accuracy: {val_accuracy * 100:.2f}%"
    )

    print(
        f"Time: {elapsed / 60:.2f} min"
    )


    history.append({
        "epoch": epoch + 1,
        "train_loss": train_loss,
        "train_accuracy": train_accuracy,
        "val_loss": val_loss,
        "val_accuracy": val_accuracy,
        "time_minutes": elapsed / 60
    })


    # --------------------------------------------------------
    # SAVE BEST CLASSIFIER
    # --------------------------------------------------------

    if val_accuracy > best_accuracy:

        best_accuracy = val_accuracy

        torch.save(
            classifier.state_dict(),
            os.path.join(
                MODEL_DIR,
                "disease_classifier_best.pth"
            )
        )

        print(
            f"Best model saved: "
            f"{best_accuracy * 100:.2f}%"
        )


# ============================================================
# SAVE FINAL CLASSIFIER
# ============================================================

torch.save(
    classifier.state_dict(),
    os.path.join(
        MODEL_DIR,
        "disease_classifier_final.pth"
    )
)


# ============================================================
# SAVE MODEL CONFIG
# ============================================================

model_config = {
    "model": "squeezenet1_1",
    "image_size": IMAGE_SIZE,
    "feature_size": int(feature_size),
    "num_classes": num_classes,
    "classes": train_dataset.classes,
    "best_validation_accuracy": best_accuracy
}

with open(
    os.path.join(
        CONFIG_DIR,
        "disease_model_config.json"
    ),
    "w",
    encoding="utf-8"
) as f:

    json.dump(
        model_config,
        f,
        indent=2
    )


# ============================================================
# SAVE HISTORY
# ============================================================

with open(
    os.path.join(
        CONFIG_DIR,
        "fast_training_history.json"
    ),
    "w",
    encoding="utf-8"
) as f:

    json.dump(
        history,
        f,
        indent=2
    )


# ============================================================
# COMPLETE
# ============================================================

print("\n" + "=" * 70)
print("TRAINING COMPLETE")
print("=" * 70)

print(
    f"Best Validation Accuracy: "
    f"{best_accuracy * 100:.2f}%"
)

print(
    "\nModel saved in:"
)

print(
    os.path.join(
        MODEL_DIR,
        "disease_classifier_best.pth"
    )
)