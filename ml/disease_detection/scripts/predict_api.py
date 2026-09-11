import json
import os
import sys

import torch
import torch.nn as nn
from PIL import Image
from torchvision import transforms, models


# ============================================================
# PATHS
# ============================================================

BASE_DIR = os.path.dirname(
    os.path.dirname(
        os.path.abspath(__file__)
    )
)

MODEL_DIR = os.path.join(
    BASE_DIR,
    "models"
)

CONFIG_DIR = os.path.join(
    BASE_DIR,
    "config"
)

CLASSIFIER_PATH = os.path.join(
    MODEL_DIR,
    "disease_classifier_best.pth"
)

CONFIG_PATH = os.path.join(
    CONFIG_DIR,
    "disease_model_config.json"
)


# ============================================================
# CONFIG
# ============================================================

IMAGE_SIZE = 128

DEVICE = torch.device("cpu")


# ============================================================
# LOAD CONFIG
# ============================================================

with open(
    CONFIG_PATH,
    "r",
    encoding="utf-8"
) as file:

    config = json.load(file)


classes = config["classes"]

num_classes = len(classes)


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
# LOAD SQUEEZENET
# ============================================================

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

classifier = nn.Linear(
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
# PREDICTION
# ============================================================

def predict_image(image_path):

    # --------------------------------------------------------
    # CHECK IMAGE
    # --------------------------------------------------------

    if not os.path.exists(image_path):

        return {
            "success": False,
            "error": "Image file not found."
        }


    # --------------------------------------------------------
    # OPEN IMAGE
    # --------------------------------------------------------

    try:

        image = Image.open(
            image_path
        ).convert("RGB")

    except Exception as error:

        return {
            "success": False,
            "error": f"Could not open image: {str(error)}"
        }


    # --------------------------------------------------------
    # TRANSFORM IMAGE
    # --------------------------------------------------------

    image_tensor = transform(
        image
    ).unsqueeze(0)

    image_tensor = image_tensor.to(
        DEVICE
    )


    # --------------------------------------------------------
    # MODEL PREDICTION
    # --------------------------------------------------------

    try:

        with torch.no_grad():

            features = backbone.features(
                image_tensor
            )

            features = torch.mean(
                features,
                dim=(2, 3)
            )

            outputs = classifier(
                features
            )

            probabilities = torch.softmax(
                outputs,
                dim=1
            )

            confidence, prediction = torch.max(
                probabilities,
                dim=1
            )

    except Exception as error:

        return {
            "success": False,
            "error": f"Prediction failed: {str(error)}"
        }


    # --------------------------------------------------------
    # RESULT
    # --------------------------------------------------------

    class_id = prediction.item()

    confidence_value = (
        confidence.item() * 100
    )

    predicted_class = classes[
        class_id
    ]


    # --------------------------------------------------------
    # CONFIDENCE LEVEL
    # --------------------------------------------------------

    if confidence_value >= 80:

        confidence_level = "high"

        safety_message = (
            "High confidence prediction. "
            "For best results, verify the symptoms on the plant."
        )

    elif confidence_value >= 60:

        confidence_level = "moderate"

        safety_message = (
            "Moderate confidence prediction. "
            "Please verify the symptoms before taking action."
        )

    else:

        confidence_level = "low"

        safety_message = (
            "The image does not provide a reliable prediction. "
            "Please upload a clear photo of the affected leaf."
        )


    # --------------------------------------------------------
    # TOP 3
    # --------------------------------------------------------

    top_values, top_indices = torch.topk(
        probabilities,
        min(3, num_classes)
    )


    top_predictions = []

    for rank in range(
        len(top_indices[0])
    ):

        idx = top_indices[0][rank].item()

        probability = (
            top_values[0][rank].item()
            * 100
        )

        top_predictions.append({
            "rank": rank + 1,
            "class": classes[idx],
            "confidence": round(
                probability,
                2
            )
        })


    # --------------------------------------------------------
    # JSON RESPONSE
    # --------------------------------------------------------

    return {
        "success": True,
        "prediction": {
            "class_id": class_id,
            "disease": predicted_class,
            "confidence": round(
                confidence_value,
                2
            ),
            "confidence_level": confidence_level,
            "safety_message": safety_message,
            "top_predictions": top_predictions
        }
    }


# ============================================================
# MAIN
# ============================================================

if len(sys.argv) < 2:

    print(
        json.dumps({
            "success": False,
            "error": "Image path is required."
        })
    )

    sys.exit(1)


image_path = sys.argv[1]

result = predict_image(
    image_path
)


# IMPORTANT:
# Node.js will parse this JSON output.

print(
    json.dumps(
        result,
        ensure_ascii=False
    )
)