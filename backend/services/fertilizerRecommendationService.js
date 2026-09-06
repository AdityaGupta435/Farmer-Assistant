const Fertilizer = require("../models/Fertilizer");

const normalize = (value) => {
  if (!value) {
    return "";
  }

  return value.toString().trim().toLowerCase();
};


/*
|--------------------------------------------------------------------------
| Fertilizer Score
|--------------------------------------------------------------------------
|
| Maximum score = 100
|
| Crop        = 40
| Soil        = 30
| Nutrients   = 20
| Type        = 10
|
*/

const calculateFertilizerScore = (fertilizer, farmerInput) => {
  let score = 0;

  const crop = normalize(farmerInput.crop);
  const soil = normalize(farmerInput.soilType);

  // --------------------------------------------------
  // Crop Match - 40 points
  // --------------------------------------------------

  const cropMatch =
    crop &&
    fertilizer.suitableCrops?.some(
      (item) => normalize(item) === crop
    );

  if (cropMatch) {
    score += 40;
  }


  // --------------------------------------------------
  // Soil Match - 30 points
  // --------------------------------------------------

  const soilMatch =
    soil &&
    fertilizer.suitableSoils?.some(
      (item) => normalize(item) === soil
    );

  if (soilMatch) {
    score += 30;
  }


  // --------------------------------------------------
  // Nutrient Relevance - 20 points
  // --------------------------------------------------
  //
  // If nutrient requirement is provided by farmer,
  // compare it with fertilizer nutrients.
  //
  // Example:
  //
  // nutrientRequirement: {
  //   nitrogen: "high",
  //   phosphorus: "medium",
  //   potassium: "low"
  // }
  //

  const nutrientRequirement =
    farmerInput.nutrientRequirement;

  if (nutrientRequirement) {

    const fertilizerNutrients =
      fertilizer.nutrients || {};

    const nutrientLevels = {
      low: 0,
      medium: 1,
      high: 2,
    };

    let nutrientScore = 0;
    let nutrientCount = 0;

    ["nitrogen", "phosphorus", "potassium"].forEach(
      (nutrient) => {

        const required =
          nutrientRequirement[nutrient];

        if (!required) {
          return;
        }

        const fertilizerValue =
          Number(
            fertilizerNutrients[nutrient] || 0
          );

        if (fertilizerValue <= 0) {
          return;
        }

        nutrientCount++;

        const requiredLevel =
          nutrientLevels[
            normalize(required)
          ];

        if (requiredLevel === undefined) {
          return;
        }

        /*
         * Basic nutrient relevance:
         *
         * Low requirement    → any presence
         * Medium requirement → moderate/high presence
         * High requirement   → high presence
         */

        if (requiredLevel === 0) {
          nutrientScore += 1;
        }

        if (
          requiredLevel === 1 &&
          fertilizerValue >= 10
        ) {
          nutrientScore += 1;
        }

        if (
          requiredLevel === 2 &&
          fertilizerValue >= 30
        ) {
          nutrientScore += 1;
        }
      }
    );

    if (nutrientCount > 0) {
      score += Math.min(
        20,
        nutrientScore * 7
      );
    }
  }


  // --------------------------------------------------
  // Fertilizer Type - 10 points
  // --------------------------------------------------

  const preferredType =
    normalize(farmerInput.fertilizerType);

  if (
    preferredType &&
    normalize(fertilizer.type) === preferredType
  ) {
    score += 10;
  }


  return Math.min(score, 100);
};


/*
|--------------------------------------------------------------------------
| Generate Recommendation Reasons
|--------------------------------------------------------------------------
*/

const getFertilizerReasons = (
  fertilizer,
  farmerInput
) => {

  const reasons = [];

  const crop = normalize(farmerInput.crop);
  const soil = normalize(farmerInput.soilType);


  // --------------------------------------------------
  // Crop
  // --------------------------------------------------

  const cropMatch =
    crop &&
    fertilizer.suitableCrops?.some(
      (item) => normalize(item) === crop
    );

  if (cropMatch) {
    reasons.push({
      type: "crop",
      points: 40,
      message:
        `Suitable for crop: ${farmerInput.crop}`,
    });
  }


  // --------------------------------------------------
  // Soil
  // --------------------------------------------------

  const soilMatch =
    soil &&
    fertilizer.suitableSoils?.some(
      (item) => normalize(item) === soil
    );

  if (soilMatch) {
    reasons.push({
      type: "soil",
      points: 30,
      message:
        `Suitable for soil: ${farmerInput.soilType}`,
    });
  }


  // --------------------------------------------------
  // Nutrient
  // --------------------------------------------------

  const nutrientRequirement =
    farmerInput.nutrientRequirement;

  if (nutrientRequirement) {

    const fertilizerNutrients =
      fertilizer.nutrients || {};

    const matchedNutrients = [];

    [
      "nitrogen",
      "phosphorus",
      "potassium",
    ].forEach((nutrient) => {

      const required =
        nutrientRequirement[nutrient];

      const available =
        Number(
          fertilizerNutrients[nutrient] || 0
        );

      if (
        required &&
        available > 0
      ) {
        matchedNutrients.push(nutrient);
      }
    });

    if (matchedNutrients.length > 0) {
      reasons.push({
        type: "nutrient",
        points: 20,
        message:
          `Provides required nutrients: ${matchedNutrients.join(", ")}`,
      });
    }
  }


  // --------------------------------------------------
  // Fertilizer Type
  // --------------------------------------------------

  const preferredType =
    normalize(farmerInput.fertilizerType);

  if (
    preferredType &&
    normalize(fertilizer.type) === preferredType
  ) {
    reasons.push({
      type: "type",
      points: 10,
      message:
        `Matches preferred fertilizer type: ${farmerInput.fertilizerType}`,
    });
  }


  return reasons;
};


/*
|--------------------------------------------------------------------------
| Get Fertilizer Recommendations
|--------------------------------------------------------------------------
*/

const getFertilizerRecommendations = async (
  farmerInput
) => {

  const fertilizers =
    await Fertilizer.find({
      isActive: true,
    });


  const recommendations =
    fertilizers
      .map((fertilizer) => {

        const score =
          calculateFertilizerScore(
            fertilizer,
            farmerInput
          );

        const reasons =
          getFertilizerReasons(
            fertilizer,
            farmerInput
          );

        return {
          fertilizer,
          score,
          reasons,
        };
      })

      // Don't return completely unrelated fertilizers
      .filter(
        (item) => item.score > 0
      )

      // Highest score first
      .sort(
        (a, b) => b.score - a.score
      );

  return recommendations;
};


module.exports = {
  calculateFertilizerScore,
  getFertilizerRecommendations,
};