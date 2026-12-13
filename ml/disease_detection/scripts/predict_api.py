import os
import sys
import json
import numpy as np
from PIL import Image

# TensorFlow warnings suppress karein taaki Node.js JSON.parse fail na ho
os.environ["TF_CPP_MIN_LOG_LEVEL"] = "3"

try:
    from ai_edge_litert.interpreter import Interpreter
except ImportError:
    try:
        from tflite_runtime.interpreter import Interpreter
    except ImportError:
        import tensorflow as tf
        Interpreter = tf.lite.Interpreter

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MODEL_PATH = os.path.join(BASE_DIR, "models", "crop_disease_v1.tflite")
LABELS_PATH = os.path.join(BASE_DIR, "models", "labels.json")
REMEDIES_PATH = os.path.join(BASE_DIR, "models", "remedies.json")


def load_labels():
    with open(LABELS_PATH, "r", encoding="utf-8") as f:
        data = json.load(f)
    # Agar labels.json list hai ya {"0": "label"} dict hai, dono handle honge
    if isinstance(data, list):
        return {i: name for i, name in enumerate(data)}
    return {int(k): v for k, v in data.items()}


def load_remedies():
    if not os.path.exists(REMEDIES_PATH):
        return {}
    with open(REMEDIES_PATH, "r", encoding="utf-8") as f:
        return json.load(f)


def get_confidence_info(conf):
    if conf >= 0.80:
        return "high", "High confidence prediction."
    if conf >= 0.55:
        return "moderate", "Moderate confidence. Please verify symptoms visually."
    return "low", "Low confidence. Try uploading a clearer, well-lit leaf photo."


def predict(image_path):
    labels = load_labels()
    remedies = load_remedies()

    interpreter = Interpreter(model_path=MODEL_PATH)
    interpreter.allocate_tensors()

    input_details = interpreter.get_input_details()
    output_details = interpreter.get_output_details()

    _, height, width, _ = input_details[0]["shape"]
    input_dtype = input_details[0]["dtype"]

    # Image load & resize
    img = Image.open(image_path).convert("RGB").resize((width, height))
    img_array = np.array(img)

    if input_dtype == np.float32:
        # MobileNetV3 / EfficientNet-Lite built-in preprocessing ke liye [0, 255] float32.
        # Agar aapne training mein rescale=1./255 kiya tha, toh niche `/ 255.0` uncomment kar dein:
        img_array = img_array.astype(np.float32)  # / 255.0
    else:
        img_array = img_array.astype(input_dtype)

    input_data = np.expand_dims(img_array, axis=0)

    interpreter.set_tensor(input_details[0]["index"], input_data)
    interpreter.invoke()

    output = interpreter.get_tensor(output_details[0]["index"])[0]

    # Agar output logits hai (probabilities nahi), toh softmax apply karein
    if output.min() < 0 or output.max() > 1.05:
        exp_x = np.exp(output - np.max(output))
        probs = exp_x / np.sum(exp_x)
    else:
        probs = output

    top_indices = np.argsort(probs)[::-1][:3]
    best_idx = int(top_indices[0])
    best_conf = float(probs[best_idx])
    best_label = labels.get(best_idx, f"Class_{best_idx}")

    remedy = remedies.get(best_label, {})
    crop_name = remedy.get("crop") or best_label.split("___")[0].replace("_", " ")
    disease_name = (
        remedy.get("disease")
        or (best_label.split("___")[1] if "___" in best_label else best_label)
    ).strip()

    conf_level, safety_msg = get_confidence_info(best_conf)

    top_predictions = []
    for rank, idx in enumerate(top_indices, start=1):
        lbl = labels.get(int(idx), f"Class_{idx}")
        rem = remedies.get(lbl, {})
        top_predictions.append({
            "rank": rank,
            "class": lbl,
            "disease": lbl,
            "crop": rem.get("crop", lbl.split("___")[0].replace("_", " ")),
            "displayName": rem.get("disease", lbl).strip(),
            "confidence": round(float(probs[idx]) * 100, 2),
        })

    return {
        "success": True,
        "prediction": {
            "disease": best_label,
            "crop": crop_name,
            "display_name": f"{crop_name} - {disease_name}" if crop_name else disease_name,
            "confidence": round(best_conf * 100, 2),
            "confidence_level": conf_level,
            "safety_message": safety_msg,
            "top_predictions": top_predictions,
        },
        "remedy": remedy or None,
    }

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print(json.dumps({"success": False, "message": "Image path required"}))
        sys.exit(1)

    try:
        result = predict(sys.argv[1])
        print(json.dumps(result))
    except Exception as e:
        print(json.dumps({"success": False, "message": str(e)}))
        sys.exit(1)