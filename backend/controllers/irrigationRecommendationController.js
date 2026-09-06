
const {
  getIrrigationRecommendations,
} = require("../services/irrigationRecommendationService");


// ------------------------------------
// Get Irrigation Recommendations
// ------------------------------------

const recommendIrrigation = async (req, res) => {
  try {
    const {
      soilType,
      waterAvailability,
      season,
    } = req.body;


    // ------------------------------------
    // Validation
    // ------------------------------------

    if (
      !soilType ||
      !waterAvailability ||
      !season
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Soil type, water availability and season are required",
      });
    }


    // ------------------------------------
    // Get Recommendations
    // ------------------------------------

    const recommendations =
      await getIrrigationRecommendations({
        soilType,
        waterAvailability,
        season,
      });


    // ------------------------------------
    // Response
    // ------------------------------------

    return res.status(200).json({
      success: true,
      count: recommendations.length,

      data: recommendations.map(
        (item) => ({
          advice: item.advice,
          crop: item.crop,
          score: item.score,
          reasons: item.reasons,
        })
      ),
    });

  } catch (error) {

    console.error(
      "Irrigation recommendation error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Unable to generate irrigation recommendations",
    });
  }
};


module.exports = {
  recommendIrrigation,
};