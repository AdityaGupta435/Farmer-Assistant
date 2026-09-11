from pathlib import Path
import json
import time

import torch
import torch.nn as nn
from torch.utils.data import DataLoader
from torchvision import datasets, models, transforms


# ============================================================
# PATHS
# ============================================================

BASE_DIR = Path(__file__).resolve().parents[1]

TRAIN_DIR = BASE_DIR / "dataset" / "train"
VAL_DIR = BASE_DIR / "dataset" / "validation"

MODEL_DIR = BASE_DIR / "models"
CONFIG_DIR = BASE_DIR / "config"

MODEL_DIR.mkdir(parents=True, exist_ok=True)
CONFIG_DIR.mkdir(parents=True, exist_ok=True)


# ============================================================
# CONFIG
# ============================================================

IMAGE_SIZE = 224
BATCH_SIZE = 8
EPOCHS = 15

LEARNING_RATE = 0.0003
WEIGHT_DECAY = 0.0001

NUM_WORKERS = 0

SEED = 42

BEST_MODEL_PATH = MODEL_DIR / "disease_resnet18_best.pth"
FINAL_MODEL_PATH = MODEL_DIR / "disease_resnet18_final.pth"

TRAINING_HISTORY_PATH = CONFIG_DIR / "training_history.json"


# ============================================================
# REPRODUCIBILITY
# ============================================================

torch.manual_seed(SEED)

if torch.cuda.is_available():
    torch.cuda.manual_seed_all(SEED)


# ============================================================
# DEVICE
# ============================================================

device = torch.device(
    "cuda" if torch.cuda.is_available() else "cpu"
)

print("=" * 70)
print("OFFLINE FARMER ASSISTANT")
print("Disease Detection Model Training")
print("=" * 70)

print()
print(f"Device        : {device}")
print(f"Image size    : {IMAGE_SIZE}x{IMAGE_SIZE}")
print(f"Batch size    : {BATCH_SIZE}")
print(f"Epochs        : {EPOCHS}")
print(f"Learning rate : {LEARNING_RATE}")
print()


# ============================================================
# DATA TRANSFORMS
# ============================================================

train_transform = transforms.Compose([
    transforms.Resize((IMAGE_SIZE, IMAGE_SIZE)),

    transforms.RandomHorizontalFlip(
        p=0.5
    ),

    transforms.RandomRotation(
        degrees=15
    ),

    transforms.ColorJitter(
        brightness=0.15,
        contrast=0.15,
        saturation=0.15
    ),

    transforms.ToTensor(),

    transforms.Normalize(
        mean=[
            0.485,
            0.456,
            0.406
        ],
        std=[
            0.229,
            0.224,
            0.225
        ]
    ),
])


val_transform = transforms.Compose([
    transforms.Resize((IMAGE_SIZE, IMAGE_SIZE)),

    transforms.ToTensor(),

    transforms.Normalize(
        mean=[
            0.485,
            0.456,
            0.406
        ],
        std=[
            0.229,
            0.224,
            0.225
        ]
    ),
])


# ============================================================
# DATASETS
# ============================================================

print("Loading datasets...")

train_dataset = datasets.ImageFolder(
    TRAIN_DIR,
    transform=train_transform
)

val_dataset = datasets.ImageFolder(
    VAL_DIR,
    transform=val_transform
)

print()
print(f"Training images   : {len(train_dataset)}")
print(f"Validation images : {len(val_dataset)}")
print(f"Classes           : {len(train_dataset.classes)}")
print()


# ============================================================
# VERIFY CLASS CONSISTENCY
# ============================================================

if train_dataset.classes != val_dataset.classes:

    print("ERROR:")
    print("Train and validation classes do not match.")

    print()
    print("Train:")
    print(train_dataset.classes)

    print()
    print("Validation:")
    print(val_dataset.classes)

    raise RuntimeError(
        "Class mismatch between train and validation."
    )


class_names = train_dataset.classes
num_classes = len(class_names)


print("Classes:")
for index, name in enumerate(class_names):
    print(f"  {index:02d} -> {name}")

print()


# ============================================================
# DATALOADERS
# ============================================================

train_loader = DataLoader(
    train_dataset,
    batch_size=BATCH_SIZE,
    shuffle=True,
    num_workers=NUM_WORKERS,
    pin_memory=torch.cuda.is_available()
)

val_loader = DataLoader(
    val_dataset,
    batch_size=BATCH_SIZE,
    shuffle=False,
    num_workers=NUM_WORKERS,
    pin_memory=torch.cuda.is_available()
)


# ============================================================
# CLASS WEIGHTS
# ============================================================

print("Calculating class weights...")

class_counts = torch.zeros(
    num_classes,
    dtype=torch.float
)

for _, label in train_dataset.samples:
    class_counts[label] += 1


# Inverse-frequency weighting.
#
# weight = total / (classes * class_count)

total_samples = class_counts.sum()

class_weights = total_samples / (
    num_classes * class_counts
)

class_weights = class_weights.to(device)


print()
print("Class distribution:")

for index, count in enumerate(class_counts):

    print(
        f"  {index:02d} "
        f"{class_names[index]:55s} "
        f"{int(count.item())}"
    )

print()


# ============================================================
# MODEL
# ============================================================

print("Loading ResNet18...")

weights = models.ResNet18_Weights.DEFAULT

model = models.resnet18(
    weights=weights
)

# Replace final classification layer.

model.fc = nn.Linear(
    model.fc.in_features,
    num_classes
)

model = model.to(device)


# ============================================================
# LOSS
# ============================================================

criterion = nn.CrossEntropyLoss(
    weight=class_weights
)


# ============================================================
# OPTIMIZER
# ============================================================

optimizer = torch.optim.AdamW(
    model.parameters(),
    lr=LEARNING_RATE,
    weight_decay=WEIGHT_DECAY
)


# ============================================================
# LEARNING RATE SCHEDULER
# ============================================================

scheduler = torch.optim.lr_scheduler.ReduceLROnPlateau(
    optimizer,
    mode="min",
    factor=0.5,
    patience=2
)


# ============================================================
# TRAINING FUNCTIONS
# ============================================================

def train_one_epoch():

    model.train()

    running_loss = 0.0
    correct = 0
    total = 0

    for images, labels in train_loader:

        images = images.to(device)
        labels = labels.to(device)

        optimizer.zero_grad()

        outputs = model(images)

        loss = criterion(
            outputs,
            labels
        )

        loss.backward()

        optimizer.step()

        running_loss += (
            loss.item()
            * images.size(0)
        )

        predictions = outputs.argmax(
            dim=1
        )

        correct += (
            predictions == labels
        ).sum().item()

        total += labels.size(0)

    epoch_loss = running_loss / total

    epoch_accuracy = (
        correct / total
    )

    return epoch_loss, epoch_accuracy


def validate():

    model.eval()

    running_loss = 0.0
    correct = 0
    total = 0

    with torch.no_grad():

        for images, labels in val_loader:

            images = images.to(device)
            labels = labels.to(device)

            outputs = model(images)

            loss = criterion(
                outputs,
                labels
            )

            running_loss += (
                loss.item()
                * images.size(0)
            )

            predictions = outputs.argmax(
                dim=1
            )

            correct += (
                predictions == labels
            ).sum().item()

            total += labels.size(0)

    epoch_loss = running_loss / total

    epoch_accuracy = (
        correct / total
    )

    return epoch_loss, epoch_accuracy


# ============================================================
# TRAINING LOOP
# ============================================================

history = []

best_val_accuracy = 0.0
best_val_loss = float("inf")

print("=" * 70)
print("STARTING TRAINING")
print("=" * 70)

print()

training_start = time.time()


for epoch in range(1, EPOCHS + 1):

    epoch_start = time.time()

    train_loss, train_accuracy = (
        train_one_epoch()
    )

    val_loss, val_accuracy = (
        validate()
    )

    scheduler.step(
        val_loss
    )

    current_lr = optimizer.param_groups[0]["lr"]

    epoch_time = (
        time.time()
        - epoch_start
    )

    record = {
        "epoch": epoch,
        "train_loss": train_loss,
        "train_accuracy": train_accuracy,
        "validation_loss": val_loss,
        "validation_accuracy": val_accuracy,
        "learning_rate": current_lr,
        "epoch_time_seconds": epoch_time
    }

    history.append(record)

    print(
        f"Epoch {epoch:02d}/{EPOCHS} | "
        f"Train Loss: {train_loss:.4f} | "
        f"Train Acc: {train_accuracy * 100:.2f}% | "
        f"Val Loss: {val_loss:.4f} | "
        f"Val Acc: {val_accuracy * 100:.2f}% | "
        f"LR: {current_lr:.6f} | "
        f"Time: {epoch_time:.1f}s"
    )

    # --------------------------------------------------------
    # SAVE BEST MODEL
    # --------------------------------------------------------

    if val_accuracy > best_val_accuracy:

        best_val_accuracy = val_accuracy
        best_val_loss = val_loss

        torch.save(
            {
                "model_state_dict": model.state_dict(),
                "class_names": class_names,
                "num_classes": num_classes,
                "image_size": IMAGE_SIZE,
                "mean": [
                    0.485,
                    0.456,
                    0.406
                ],
                "std": [
                    0.229,
                    0.224,
                    0.225
                ],
                "best_validation_accuracy": best_val_accuracy,
                "best_validation_loss": best_val_loss
            },
            BEST_MODEL_PATH
        )

        print(
            f"  -> Best model saved: "
            f"{BEST_MODEL_PATH.name}"
        )

    print()


# ============================================================
# SAVE FINAL MODEL
# ============================================================

torch.save(
    {
        "model_state_dict": model.state_dict(),
        "class_names": class_names,
        "num_classes": num_classes,
        "image_size": IMAGE_SIZE,
        "mean": [
            0.485,
            0.456,
            0.406
        ],
        "std": [
            0.229,
            0.224,
            0.225
        ],
        "final_validation_accuracy": (
            history[-1]["validation_accuracy"]
        )
    },
    FINAL_MODEL_PATH
)


# ============================================================
# SAVE TRAINING HISTORY
# ============================================================

training_time = (
    time.time()
    - training_start
)

training_result = {
    "model": "ResNet18",
    "dataset": "PlantVillage",
    "num_classes": num_classes,
    "class_names": class_names,
    "train_images": len(train_dataset),
    "validation_images": len(val_dataset),
    "epochs": EPOCHS,
    "batch_size": BATCH_SIZE,
    "learning_rate": LEARNING_RATE,
    "weight_decay": WEIGHT_DECAY,
    "device": str(device),
    "best_validation_accuracy": best_val_accuracy,
    "best_validation_loss": best_val_loss,
    "total_training_time_seconds": training_time,
    "history": history
}


with open(
    TRAINING_HISTORY_PATH,
    "w",
    encoding="utf-8"
) as file:

    json.dump(
        training_result,
        file,
        indent=2
    )


# ============================================================
# COMPLETE
# ============================================================

print("=" * 70)
print("TRAINING COMPLETE")
print("=" * 70)

print()

print(
    f"Best validation accuracy : "
    f"{best_val_accuracy * 100:.2f}%"
)

print(
    f"Best validation loss     : "
    f"{best_val_loss:.4f}"
)

print()

print(
    f"Best model : "
    f"{BEST_MODEL_PATH}"
)

print(
    f"Final model: "
    f"{FINAL_MODEL_PATH}"
)

print(
    f"History    : "
    f"{TRAINING_HISTORY_PATH}"
)

print()

print(
    f"Training time: "
    f"{training_time / 60:.2f} minutes"
)

print()

print("Next:")
print("4D-2F — Model Evaluation on Official Test Set")