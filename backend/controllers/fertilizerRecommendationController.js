const {
  getFertilizerRecommendations,
} = require("../services/fertilizerRecommendationService");


const recommendFertilizers = async (req, res) => {
  try {
    const {
      crop,
      soilType,
    } = req.body;


    // -------------------------
    // Validation
    // -------------------------

    if (!crop || !soilType) {
      return res.status(400).json({
        success: false,
        message: "Crop and soil type are required",
      });
    }


    // -------------------------
    // Get Recommendations
    // -------------------------

    const recommendations =
      await getFertilizerRecommendations({
        crop,
        soilType,
      });


    // -------------------------
    // Response
    // -------------------------

    return res.status(200).json({
      success: true,
      count: recommendations.length,
      data: recommendations.map((item) => ({
        fertilizer: item.fertilizer,
        score: item.score,
        reasons: item.reasons,
      })),
    });

  } catch (error) {

    console.error(
      "Fertilizer recommendation error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Unable to generate fertilizer recommendations",
    });
  }
};


module.exports = {
  recommendFertilizers,
};