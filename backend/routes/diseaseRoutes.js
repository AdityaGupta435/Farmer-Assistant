const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const {
  getDiseases,
  getDiseaseById,
} = require("../controllers/diseaseController");

const {
  predictDisease,
} = require("../services/diseaseMLService");

const Disease = require("../models/Disease");

const router = express.Router();


// ============================================================
// DISEASE IMAGE UPLOAD CONFIGURATION
// ============================================================

const uploadDir = path.join(
  __dirname,
  "../uploads/disease"
);

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, {
    recursive: true,
  });
}


const storage = multer.diskStorage({

  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },

  filename: (req, file, cb) => {

    const extension = path.extname(
      file.originalname
    );

    const filename =
      `disease-${Date.now()}${extension}`;

    cb(null, filename);
  },

});


const upload = multer({

  storage,

  limits: {
    fileSize: 5 * 1024 * 1024,
  },

  fileFilter: (req, file, cb) => {

    const allowedTypes = [
      "image/jpeg",
      "image/jpg",
      "image/png",
      "image/webp",
    ];

    if (
      allowedTypes.includes(
        file.mimetype
      )
    ) {

      cb(null, true);

    } else {

      cb(
        new Error(
          "Only JPG, JPEG, PNG and WEBP images are allowed."
        )
      );

    }

  },

});


// ============================================================
// GET ALL DISEASES
// ============================================================

router.get(
  "/",
  getDiseases
);


// ============================================================
// PREDICT DISEASE FROM IMAGE
// ============================================================

router.post("/predict", upload.single("image"), async (req, res) => {
  let imagePath = null;

  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Disease image is required",
      });
    }

    imagePath = req.file.path;

    // Python ML prediction
    const mlResult = await predictDisease(imagePath);

    if (!mlResult || !mlResult.success || !mlResult.prediction) {
      return res.status(500).json({
        success: false,
        message: "Disease prediction failed",
      });
    }

    const prediction = mlResult.prediction;

    /*
      ML format:
      02_Tomato_Late_Blight

      Database format:
      crop: Tomato
      diseaseName: Late Blight
    */

    let mlDisease = prediction.disease || "";

    // Remove class number: 02_
    mlDisease = mlDisease.replace(/^\d+_/, "");

    // Convert underscores to spaces
    mlDisease = mlDisease.replace(/_/g, " ");

    // Extract crop
    const parts = mlDisease.split(" ");

    const crop = parts[0];

    // Remaining text = disease name
    const diseaseName = parts.slice(1).join(" ").trim();

    // Find matching knowledge-base record
    const knowledge = await Disease.findOne({
      crop: {
        $regex: `^${crop}$`,
        $options: "i",
      },
      diseaseName: {
        $regex: `^${diseaseName}$`,
        $options: "i",
      },
      isActive: true,
    });

    return res.status(200).json({
      success: true,

      prediction: {
        disease: prediction.disease,
        displayName: diseaseName,
        confidence: prediction.confidence,
        confidenceLevel: prediction.confidence_level,
        safetyMessage: prediction.safety_message,
        topPredictions: prediction.top_predictions,
      },

      knowledge: knowledge || null,
    });

  } catch (error) {
    console.error("Disease prediction error:", error);

    return res.status(500).json({
      success: false,
      message: "Disease prediction failed",
      error: error.message,
    });

  } finally {
    // Delete uploaded temporary image
    if (imagePath) {
      try {
        await fs.unlink(imagePath);
      } catch (error) {
        console.error("Failed to delete temporary image:", error.message);
      }
    }
  }
});


// ============================================================
// GET DISEASE BY ID
// ============================================================

router.get(
  "/:id",
  getDiseaseById
);


module.exports = router;