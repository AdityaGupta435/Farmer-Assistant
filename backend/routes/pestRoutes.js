const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const {
  getAllPests,
  getPestCrops,
  getPestById,
  diagnosePestAI,
} = require("../controllers/pestController");

const { predictPest } = require("../services/pestMLService");
const Pest = require("../models/Pest");

const router = express.Router();

// ============================================================
// PEST IMAGE UPLOAD CONFIGURATION (FOR ML VISION INFERENCE)
// ============================================================

const uploadDir = path.join(__dirname, "../uploads/pest");

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const extension = path.extname(file.originalname);
    const filename = `pest-${Date.now()}${extension}`;
    cb(null, filename);
  },
});

const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5 MB max
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = [
      "image/jpeg",
      "image/jpg",
      "image/png",
      "image/webp",
    ];

    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Only JPG, JPEG, PNG and WEBP images are allowed."));
    }
  },
});

/*
========================================
GET ALL PESTS
GET /api/pests
GET /api/pests?crop=Tomato&severity=high&search=borer
========================================
*/
router.get("/", getAllPests);

/*
========================================
GET DISTINCT CROPS WITH PEST SUMMARY
GET /api/pests/crops
========================================
*/
router.get("/crops", getPestCrops);

/*
========================================
AI PEST DIAGNOSIS (SYMPTOM-BASED)
POST /api/pests/diagnose-ai
========================================
*/
router.post("/diagnose-ai", diagnosePestAI);

/*
========================================
ML PEST IMAGE PREDICTION (PHOTO-BASED)
POST /api/pests/predict
========================================
*/
router.post("/predict", upload.single("image"), async (req, res) => {
  let imagePath = null;

  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Pest image file is required.",
      });
    }

    imagePath = req.file.path;

    // Run Python ML Vision Prediction
    const mlResult = await predictPest(imagePath);

    if (!mlResult || !mlResult.success || !mlResult.prediction) {
      return res.status(500).json({
        success: false,
        message: mlResult?.error || "Pest ML prediction failed.",
      });
    }

    const prediction = mlResult.prediction;

    // Extract Crop and Pest Name
    const crop = prediction.crop || "";
    const pestName = prediction.displayName || "";

    // Query MongoDB database for complete IPM knowledge record
    const knowledge = await Pest.findOne({
      crop: { $regex: `^${crop}$`, $options: "i" },
      pestName: { $regex: pestName, $options: "i" },
      isActive: true,
    }).lean();

    // If exact name query misses, fallback to crop-based or text search
    let resolvedKnowledge = knowledge;
    if (!resolvedKnowledge) {
      resolvedKnowledge = await Pest.findOne({
        crop: { $regex: `^${crop}$`, $options: "i" },
        isActive: true,
      }).lean();
    }

    return res.status(200).json({
      success: true,
      prediction: {
        pest: prediction.pest,
        crop: prediction.crop,
        displayName: prediction.displayName,
        localName: prediction.localName,
        scientificName: prediction.scientificName,
        confidence: prediction.confidence,
        confidenceLevel: prediction.confidence_level,
        safetyMessage: prediction.safety_message,
        topPredictions: prediction.top_predictions,
      },
      knowledge: resolvedKnowledge || null,
      source: "pytorch-squeezenet-ml",
    });
  } catch (error) {
    console.error("Pest ML prediction error:", error);
    return res.status(500).json({
      success: false,
      message: "Pest image prediction failed.",
      error: error.message,
    });
  } finally {
    // Clean up temporary image
    if (imagePath) {
      try {
        await fs.promises.unlink(imagePath);
      } catch (err) {
        console.error("Failed to delete temp pest image:", err.message);
      }
    }
  }
});

/*
========================================
GET SINGLE PEST BY ID
GET /api/pests/:id
========================================
*/
router.get("/:id", getPestById);

module.exports = router;