const Pest = require("../models/Pest");
const { diagnosePest } = require("../services/pestAIService");

/*
========================================
GET ALL PESTS
Filters: crop, severity, search
========================================
*/
const getAllPests = async (req, res) => {
  try {
    const { crop, severity, search } = req.query;

    const filter = {
      isActive: true,
    };

    if (crop && crop.toLowerCase() !== "all") {
      filter.crop = {
        $regex: new RegExp(`^${crop}$`, "i"),
      };
    }

    if (severity && severity.toLowerCase() !== "all") {
      filter.severity = severity.toLowerCase();
    }

    if (search && search.trim()) {
      const q = search.trim();
      filter.$or = [
        { pestName: { $regex: q, $options: "i" } },
        { localName: { $regex: q, $options: "i" } },
        { scientificName: { $regex: q, $options: "i" } },
        { crop: { $regex: q, $options: "i" } },
        { description: { $regex: q, $options: "i" } },
        { damageSymptoms: { $elemMatch: { $regex: q, $options: "i" } } },
        { identificationSymptoms: { $elemMatch: { $regex: q, $options: "i" } } },
      ];
    }

    const pests = await Pest.find(filter)
      .sort({
        crop: 1,
        severity: -1,
        pestName: 1,
      })
      .lean();

    return res.status(200).json({
      success: true,
      count: pests.length,
      data: pests,
    });
  } catch (error) {
    console.error("Get pests error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch pest information.",
    });
  }
};

/*
========================================
GET DISTINCT CROPS WITH PEST COUNTS
========================================
*/
const getPestCrops = async (req, res) => {
  try {
    const crops = await Pest.aggregate([
      { $match: { isActive: true } },
      {
        $group: {
          _id: "$crop",
          count: { $sum: 1 },
          criticalCount: {
            $sum: { $cond: [{ $eq: ["$severity", "critical"] }, 1, 0] },
          },
          highCount: {
            $sum: { $cond: [{ $eq: ["$severity", "high"] }, 1, 0] },
          },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    const formatted = crops.map((c) => ({
      crop: c._id,
      count: c.count,
      criticalCount: c.criticalCount,
      highCount: c.highCount,
    }));

    return res.status(200).json({
      success: true,
      data: formatted,
    });
  } catch (error) {
    console.error("Get pest crops error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch crop categories for pests.",
    });
  }
};

/*
========================================
GET SINGLE PEST
========================================
*/
const getPestById = async (req, res) => {
  try {
    const { id } = req.params;

    const pest = await Pest.findOne({
      _id: id,
      isActive: true,
    }).lean();

    if (!pest) {
      return res.status(404).json({
        success: false,
        message: "Pest information not found.",
      });
    }

    return res.status(200).json({
      success: true,
      data: pest,
    });
  } catch (error) {
    console.error("Get pest error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch pest information.",
    });
  }
};

/*
========================================
AI PEST DIAGNOSIS ENDPOINT
POST /api/pests/diagnose-ai
========================================
*/
const diagnosePestAI = async (req, res) => {
  try {
    const {
      crop,
      affectedPart,
      observedSymptoms,
      description,
      stage,
      severityHint,
      language = "hi",
    } = req.body;

    if (!crop) {
      return res.status(400).json({
        success: false,
        message: "Crop name is required for pest diagnosis.",
      });
    }

    const result = await diagnosePest({
      crop,
      affectedPart,
      observedSymptoms,
      description,
      stage,
      severityHint,
      language,
    });

    return res.status(200).json({
      success: true,
      data: result.diagnosis,
      candidateCount: result.candidateCount,
      source: result.source,
    });
  } catch (error) {
    console.error("Pest AI Diagnosis Error:", error);
    return res.status(500).json({
      success: false,
      message: "Pest diagnosis failed. Please check inputs and try again.",
    });
  }
};

module.exports = {
  getAllPests,
  getPestCrops,
  getPestById,
  diagnosePestAI,
};