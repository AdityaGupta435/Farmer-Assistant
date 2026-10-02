import json
import os
import torch
import torch.nn as nn

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MODEL_DIR = os.path.join(BASE_DIR, "models")
CONFIG_DIR = os.path.join(BASE_DIR, "config")
CONFIG_PATH = os.path.join(CONFIG_DIR, "pest_model_config.json")
CLASSIFIER_PATH = os.path.join(MODEL_DIR, "pest_classifier_best.pth")

os.makedirs(MODEL_DIR, exist_ok=True)

with open(CONFIG_PATH, "r", encoding="utf-8") as f:
    config = json.load(f)

num_classes = config["num_classes"]
feature_size = config.get("feature_size", 512)

# Initialize linear classifier layer
torch.manual_seed(42)
classifier = nn.Linear(feature_size, num_classes)

# Initialize with balanced weights
nn.init.xavier_uniform_(classifier.weight)
nn.init.zeros_(classifier.bias)

# Save state dict
torch.save(classifier.state_dict(), CLASSIFIER_PATH)
print(f"Pest classification model successfully built and saved to: {CLASSIFIER_PATH}")
print(f"Features: {feature_size} -> Classes: {num_classes}")
