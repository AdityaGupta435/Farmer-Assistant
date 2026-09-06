const Crop = require("../models/Crop");

const normalize = (value) => {
    if (!value) {
        return "";
    }

    return value
        .toString()
        .trim()
        .toLowerCase();
};


const calculateCropScore = (crop, farmerInput) => {
    let score = 0;

    const reasons = [];

    const soil = normalize(
        farmerInput.soilType
    );

    const season = normalize(
        farmerInput.season
    );

    const water = normalize(
        farmerInput.waterAvailability
    );

    const region = normalize(
        farmerInput.region
    );


    // -------------------------
    // Soil Match - 40 points
    // -------------------------

    if (
        soil &&
        crop.suitableSoils.some(
            (item) => normalize(item) === soil
        )
    ) {
        score += 40;

        reasons.push({
            type: "soil",
            points: 40,
            message: `Soil matches: ${farmerInput.soilType}`
        });
    }


    // -------------------------
    // Season Match - 30 points
    // -------------------------

    if (
        season &&
        crop.suitableSeasons.some(
            (item) => normalize(item) === season
        )
    ) {
        score += 30;

        reasons.push({
            type: "season",
            points: 30,
            message: `Suitable season: ${farmerInput.season}`
        });
    }


    // -------------------------
    // Water Match - 20 points
    // -------------------------

    if (
        water &&
        normalize(crop.waterRequirement) === water
    ) {
        score += 20;

        reasons.push({
            type: "water",
            points: 20,
            message: `Water requirement matches: ${crop.waterRequirement}`
        });
    }


    // -------------------------
    // Region Match - 10 points
    // -------------------------

    if (
        region &&
        crop.suitableRegions.some(
            (item) =>
                normalize(item) === region
        )
    ) {
        score += 10;

        reasons.push({
            type: "region",
            points: 10,
            message: `Suitable region: ${farmerInput.region}`
        });
    }


    return {
        score,
        reasons
    };
};


const getCropRecommendations = async (farmerInput) => {

    const crops = await Crop.find({
        isActive: true
    });

    const season = normalize(
        farmerInput.season
    );

    const currentMonth =
        new Date().getMonth() + 1;


    const recommendations = crops

        // -------------------------
        // Season filter
        // -------------------------
        .filter((crop) => {

            if (!season) {
                return true;
            }

            return crop.suitableSeasons.some(
                (item) =>
                    normalize(item) === season
            );
        })


        // -------------------------
        // Sowing month filter
        // -------------------------
        .filter((crop) => {

            if (
                !crop.sowingMonths ||
                crop.sowingMonths.length === 0
            ) {
                return true;
            }


            // Current month + next 2 months
            const upcomingMonths = [
                currentMonth,
                ((currentMonth) % 12) + 1,
                ((currentMonth + 1) % 12) + 1
            ];


            return crop.sowingMonths.some(
                (month) =>
                    upcomingMonths.includes(month)
            );
        })


        // -------------------------
        // Calculate score
        // -------------------------
        .map((crop) => {

    const result = calculateCropScore(
        crop,
        farmerInput
    );

    return {
        crop,
        score: result.score,
        reasons: result.reasons
    };
})


        // -------------------------
        // Remove zero-score crops
        // -------------------------
        .filter(
            (item) => item.score > 0
        )


        // -------------------------
        // Highest score first
        // -------------------------
        .sort(
            (a, b) =>
                b.score - a.score
        );


    return recommendations;
};


module.exports = {
    calculateCropScore,
    getCropRecommendations
};