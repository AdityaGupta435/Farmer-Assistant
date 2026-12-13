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
        message: mlResult?.message || "Disease prediction failed",
      });
    }

    const prediction = mlResult.prediction;
    const crop = (prediction.crop || "").trim();
    const diseaseName = (prediction.display_name || "").trim();

    // 1. Pehle MongoDB knowledge-base mein check karein
    let knowledge = await Disease.findOne({
      crop: { $regex: `^${crop}$`, $options: "i" },
      diseaseName: { $regex: `^${diseaseName}$`, $options: "i" },
      isActive: true,
    });

    // 2. Agar DB mein record na mile, toh remedies.json se fallback map karein
    if (!knowledge && mlResult.remedy) {
      const r = mlResult.remedy;
      const severityMap = {
        none: "low",
        low: "low",
        medium: "medium",
        high: "high",
        critical: "critical",
      };

      knowledge = {
        crop: r.crop || crop,
        diseaseName: (r.disease || diseaseName).trim(),
        localName: r.hi || "",
        description: r.symptoms || "",
        symptoms: r.symptoms ? [r.symptoms] : [],
        severity: severityMap[(r.severity || "medium").toLowerCase()] || "medium",
        causes: [],
        treatment: [r.organic_remedy, r.chemical_remedy].filter(Boolean),
        organicControl: r.organic_remedy ? [r.organic_remedy] : [],
        chemicalControl: r.chemical_remedy ? [r.chemical_remedy] : [],
        prevention: r.prevention ? [r.prevention] : [],
        hi: r.hi || "",
        mr: r.mr || "",
        isHealthy: Boolean(r.is_healthy),
      };
    }

    return res.status(200).json({
      success: true,
      prediction: {
        disease: prediction.disease,
        crop,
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
    // Fixed: fs.promises.unlink use karein taaki temp file actually delete ho
    if (imagePath) {
      try {
        await fs.promises.unlink(imagePath);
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