const IrrigationAdvice = require("../models/IrrigationAdvice");

const normalize = (value) => {
  if (!value) {
    return "";
  }

  return value
    .toString()
    .trim()
    .toLowerCase();
};


// ------------------------------------
// Calculate Irrigation Score
// ------------------------------------

const calculateIrrigationScore = (
  advice,
  farmerInput,
) => {
  let score = 0;

  const reasons = [];

  const soil = normalize(
    farmerInput.soilType,
  );

  const waterAvailability = normalize(
    farmerInput.waterAvailability,
  );

  const season = normalize(
    farmerInput.season,
  );


  // ------------------------------------
  // Soil Match - 40 points
  // ------------------------------------

  if (
    soil &&
    advice.suitableSoils.some(
      (item) =>
        normalize(item) === soil,
    )
  ) {
    score += 40;

    reasons.push({
      type: "soil",
      points: 40,
      message: `Suitable for soil: ${farmerInput.soilType}`,
    });
  }


  // ------------------------------------
  // Water Availability - 30 points
  // ------------------------------------

  if (
    waterAvailability &&
    advice.suitableWaterAvailability.some(
      (item) =>
        normalize(item) ===
        waterAvailability,
    )
  ) {
    score += 30;

    reasons.push({
      type: "waterAvailability",
      points: 30,
      message: `Suitable for available water: ${farmerInput.waterAvailability}`,
    });
  }


  // ------------------------------------
  // Season Match - 30 points
  // ------------------------------------

  if (
    season &&
    advice.suitableSeasons.some(
      (item) =>
        normalize(item) === season,
    )
  ) {
    score += 30;

    reasons.push({
      type: "season",
      points: 30,
      message: `Suitable season: ${farmerInput.season}`,
    });
  }


  return {
    score,
    reasons,
  };
};


// ------------------------------------
// Get Recommendations
// ------------------------------------

const getIrrigationRecommendations = async (
  farmerInput,
) => {
  const adviceList =
    await IrrigationAdvice.find({
      isActive: true,
    }).populate(
      "crop",
      "name localNames category waterRequirement",
    );


  const recommendations =
    adviceList
      .filter(
        (advice) =>
          advice.crop &&
          advice.crop.isActive !== false,
      )
      .map((advice) => {
        const result =
          calculateIrrigationScore(
            advice,
            farmerInput,
          );

        return {
          advice,
          crop: advice.crop,
          score: result.score,
          reasons: result.reasons,
        };
      })
      .filter(
        (item) =>
          item.score > 0,
      )
      .sort(
        (a, b) =>
          b.score - a.score,
      );


  return recommendations;
};


module.exports = {
  calculateIrrigationScore,
  getIrrigationRecommendations,
};