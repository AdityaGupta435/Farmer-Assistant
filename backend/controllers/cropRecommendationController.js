const {
    getCropRecommendations
} = require("../services/cropRecommendationService");


const recommendCrops = async (req, res) => {
    try {
        console.log("Crop Recommendation Body:", req.body);

        const {
            soilType,
            season,
            waterAvailability,
            region
        } = req.body;


        if (
            !soilType ||
            !season ||
            !waterAvailability ||
            !region
        ) {
            return res.status(400).json({
                success: false,
                message:
                    "Soil type, season, water availability and region are required"
            });
        }


        const recommendations =
            await getCropRecommendations({
                soilType,
                season,
                waterAvailability,
                region
            });


       return res.status(200).json({
    success: true,
    count: recommendations.length,
    data: recommendations.map(
        (item) => ({
            crop: item.crop,
            score: item.score,
            reasons: item.reasons
        })
    )
});

    } catch (error) {

        console.error(
            "Crop recommendation error:",
            error
        );

        return res.status(500).json({
            success: false,
            message:
                "Unable to generate crop recommendations"
        });
    }
};


module.exports = {
    recommendCrops
};