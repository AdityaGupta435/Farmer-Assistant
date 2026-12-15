const express = require("express");

const {
    getWeather
} = require("../services/weatherService");

const {
    getWeatherAdvisory
} = require("../services/weatherAdvisoryService");

const router = express.Router();

router.get("/", async (req, res) => {
    const {
        latitude,
        longitude,
        language = "hi",
        soilType = null,
        waterSource = null,
        crop = null
    } = req.query;

    try {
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

        // Graceful fallback on 429 Rate Limit so UI doesn't crash with 500
        if (error?.message && error.message.includes("429")) {
            const fallbackWeather = {
                temperature: 28,
                humidity: 55,
                rain: 0,
                windSpeed: 8,
                condition: "Unavailable (Rate Limited)",
            };

            const advisory = getWeatherAdvisory({
                temperature: fallbackWeather.temperature,
                humidity: fallbackWeather.humidity,
                rain: fallbackWeather.rain,
                windSpeed: fallbackWeather.windSpeed,
                language,
                crop,
                soilType,
                waterSource,
            });

            return res.status(200).json({
                success: true,
                rateLimited: true,
                weather: fallbackWeather,
                forecast: [],
                advisory,
                farmContext: {
                    soilType,
                    waterSource,
                    crop,
                },
            });
        }

        return res.status(500).json({
            success: false,
            message: "Unable to fetch weather"
        });
    }
});


module.exports = router;