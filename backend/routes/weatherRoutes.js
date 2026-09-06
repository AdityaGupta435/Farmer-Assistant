const express = require("express");

const {
    getWeather
} = require("../services/weatherService");

const {
    getWeatherAdvisory
} = require("../services/weatherAdvisoryService");

const router = express.Router();

router.get("/", async (req, res) => {

    try {

        const {
            latitude,
            longitude,
            language = "hi",
            soilType = null,
            waterSource = null,
            crop = null
        } = req.query;


        // ==========================================
        // VALIDATION
        // ==========================================

        if (
            latitude === undefined ||
            longitude === undefined
        ) {
            return res.status(400).json({
                success: false,
                message: "Latitude and longitude are required"
            });
        }


        // ==========================================
        // GET WEATHER
        // ==========================================

        const weather =
            await getWeather(
                latitude,
                longitude
            );


        // ==========================================
        // PERSONALIZED WEATHER ADVISORY
        // ==========================================

        const advisory =
            getWeatherAdvisory({

                temperature:
                    weather.weather.temperature,

                humidity:
                    weather.weather.humidity,

                rain:
                    weather.weather.rain,

                windSpeed:
                    weather.weather.windSpeed,

                language,

                crop,

                soilType,

                waterSource
            });


        // ==========================================
        // RESPONSE
        // ==========================================

        return res.status(200).json({

            ...weather,

            advisory,

            farmContext: {
                soilType,
                waterSource,
                crop
            }
        });


    } catch (error) {

        console.error(
            "Weather route error:",
            error
        );


        return res.status(500).json({
            success: false,
            message: "Unable to fetch weather"
        });
    }
});


module.exports = router;