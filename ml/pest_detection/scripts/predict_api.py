import json
import os
import sys

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")

import torch
import torch.nn as nn
from PIL import Image
from torchvision import transforms, models

# ============================================================
# PATHS
# ============================================================

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MODEL_DIR = os.path.join(BASE_DIR, "models")
CONFIG_DIR = os.path.join(BASE_DIR, "config")

CLASSIFIER_PATH = os.path.join(MODEL_DIR, "pest_classifier_best.pth")
CONFIG_PATH = os.path.join(CONFIG_DIR, "pest_model_config.json")
CLASSES_PATH = os.path.join(CONFIG_DIR, "classes.json")

# ============================================================
# CONFIG
# ============================================================

IMAGE_SIZE = 128
DEVICE = torch.device("cpu")

# Load model configuration
with open(CONFIG_PATH, "r", encoding="utf-8") as f:
    config = json.load(f)

classes = config["classes"]
num_classes = len(classes)

# Load class metadata
class_meta = {}
if os.path.exists(CLASSES_PATH):
    with open(CLASSES_PATH, "r", encoding="utf-8") as f:
        meta_data = json.load(f)
        for item in meta_data.get("classes", []):
            class_meta[item["id"]] = item

# ============================================================
# TRANSFORM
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
# LOAD BACKBONE & CLASSIFIER
# ============================================================

try:
    weights = models.SqueezeNet1_1_Weights.DEFAULT
    backbone = models.squeezenet1_1(weights=weights)
except Exception:
    backbone = models.squeezenet1_1(weights=None)

backbone = backbone.to(DEVICE)
backbone.eval()

for param in backbone.parameters():
    param.requires_grad = False

classifier = nn.Linear(512, num_classes)
if os.path.exists(CLASSIFIER_PATH):
    classifier.load_state_dict(
        torch.load(CLASSIFIER_PATH, map_location=DEVICE, weights_only=True)
    )
classifier = classifier.to(DEVICE)
classifier.eval()

# ============================================================
# PREDICTION FUNCTION
# ============================================================

def predict_image(image_path):
    if not os.path.exists(image_path):
        return {
            "success": False,
            "error": "Image file not found."
        }

    try:
        image = Image.open(image_path).convert("RGB")
    except Exception as error:
        return {
            "success": False,
            "error": f"Could not open image: {str(error)}"
        }

    image_tensor = transform(image).unsqueeze(0).to(DEVICE)

    try:
        with torch.no_grad():
            features = backbone.features(image_tensor)
            features = torch.mean(features, dim=(2, 3))
            outputs = classifier(features)
            probabilities = torch.softmax(outputs, dim=1)

            confidence, prediction = torch.max(probabilities, dim=1)

            confidence_percent = round(confidence.item() * 100, 2)
            predicted_index = prediction.item()
            predicted_class = classes[predicted_index]

            # Top 3 predictions
            top_probs, top_indices = torch.topk(probabilities, min(3, num_classes))
            top_predictions = []

            for prob, index in zip(top_probs[0], top_indices[0]):
                idx = index.item()
                cls_name = classes[idx]
                meta = class_meta.get(idx, {})
                display_clean = cls_name
                if "_" in cls_name:
                    display_clean = " ".join(cls_name.split("_")[1:])
                top_predictions.append({
                    "pest": cls_name,
                    "crop": meta.get("crop", cls_name.split("_")[1] if len(cls_name.split("_")) > 1 else "Unknown"),
                    "displayName": meta.get("pest", display_clean),
                    "localName": meta.get("local_name", ""),
                    "scientificName": meta.get("scientific_name", ""),
                    "confidence": round(prob.item() * 100, 2)
                })

            # Confidence Level and Safety Guidelines
            if confidence_percent >= 80:
                confidence_level = "High"
                safety_message = (
                    "ML model confidence is high. Verify with visible field symptoms before applying pesticides."
                )
            elif confidence_percent >= 55:
                confidence_level = "Moderate"
                safety_message = (
                    "Moderate confidence. Cross-check with agronomic symptom guides or consult a local KVK extension officer."
                )
            else:
                confidence_level = "Low"
                safety_message = (
                    "Low confidence. The image may be blurry or under insufficient lighting. Please take a clearer, closer photo of the pest."
                )

            # Metadata for predicted class
            predicted_meta = class_meta.get(predicted_index, {})
            crop_name = predicted_meta.get("crop", predicted_class.split("_")[1] if len(predicted_class.split("_")) > 1 else "Crop")
            pest_display = predicted_meta.get("pest", predicted_class)
            local_name = predicted_meta.get("local_name", "")
            scientific_name = predicted_meta.get("scientific_name", "")

            return {
                "success": True,
                "prediction": {
                    "pest": predicted_class,
                    "crop": crop_name,
                    "displayName": pest_display,
                    "localName": local_name,
                    "scientificName": scientific_name,
                    "confidence": confidence_percent,
                    "confidence_level": confidence_level,
                    "safety_message": safety_message,
                    "top_predictions": top_predictions
                }
            }

    except Exception as error:
        return {
            "success": False,
            "error": f"Prediction error: {str(error)}"
        }

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print(json.dumps({
            "success": False,
            "error": "Usage: python predict_api.py <image_path>"
        }))
        sys.exit(1)

    image_path = sys.argv[1]
    result = predict_image(image_path)
    print(json.dumps(result, ensure_ascii=False))
    sys.stdout.flush()
