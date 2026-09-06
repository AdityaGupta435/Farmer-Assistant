const getWeatherAdvisory = ({
    temperature,
    humidity,
    rain,
    windSpeed,
    language = "hi",
    crop = null,
    soilType = null,
    waterSource = null
}) => {

    const advisories = [];

    // ==========================================
    // WEATHER RULES
    // ==========================================

    if (rain >= 10) {

        advisories.push({
            type: "rain",
            priority: "high",
            icon: "🌧️",

            title:
                language === "hi"
                    ? "भारी बारिश की संभावना"
                    : "Heavy rainfall condition",

            message:
                language === "hi"
                    ? "खेत में पानी जमा होने से बचाएँ और जल निकासी की व्यवस्था जाँचें।"
                    : "Check drainage and prevent waterlogging in the field."
        });

    } else if (rain > 0) {

        advisories.push({
            type: "rain",
            priority: "medium",
            icon: "🌦️",

            title:
                language === "hi"
                    ? "बारिश हो रही है"
                    : "Rain detected",

            message:
                language === "hi"
                    ? "आज सिंचाई की आवश्यकता कम हो सकती है। खेत की नमी जाँचें।"
                    : "Irrigation may be reduced today. Check soil moisture."
        });
    }


    // ==========================================
    // TEMPERATURE
    // ==========================================

    if (temperature >= 35) {

        advisories.push({
            type: "temperature",
            priority: "high",
            icon: "🌡️",

            title:
                language === "hi"
                    ? "अधिक तापमान"
                    : "High temperature",

            message:
                language === "hi"
                    ? "फसल में गर्मी के तनाव से बचाने के लिए मिट्टी की नमी पर ध्यान दें।"
                    : "Monitor soil moisture to reduce heat stress on crops."
        });

    } else if (temperature <= 10) {

        advisories.push({
            type: "temperature",
            priority: "medium",
            icon: "🥶",

            title:
                language === "hi"
                    ? "कम तापमान"
                    : "Low temperature",

            message:
                language === "hi"
                    ? "कम तापमान के प्रति संवेदनशील फसलों की निगरानी करें।"
                    : "Monitor crops that are sensitive to low temperatures."
        });
    }


    // ==========================================
    // HUMIDITY
    // ==========================================

    if (humidity >= 80) {

        advisories.push({
            type: "humidity",
            priority: "medium",
            icon: "💧",

            title:
                language === "hi"
                    ? "नमी अधिक है"
                    : "High humidity",

            message:
                language === "hi"
                    ? "अधिक नमी से फफूंद रोग का जोखिम बढ़ सकता है। फसल की नियमित निगरानी करें।"
                    : "High humidity can increase fungal disease risk. Monitor crops regularly."
        });
    }


    // ==========================================
    // WIND
    // ==========================================

    if (windSpeed >= 30) {

        advisories.push({
            type: "wind",
            priority: "high",
            icon: "💨",

            title:
                language === "hi"
                    ? "तेज़ हवा"
                    : "Strong wind",

            message:
                language === "hi"
                    ? "कमजोर पौधों और खड़ी फसलों को तेज़ हवा से होने वाले नुकसान के लिए जाँचें।"
                    : "Check standing crops and weak plants for possible wind damage."
        });
    }


    // ==========================================
    // CROP-SPECIFIC RULES
    // ==========================================

    if (crop) {

        const cropName = crop.toLowerCase();


        // Soybean
        if (
            cropName.includes("soybean") ||
            cropName.includes("soya") ||
            cropName.includes("सोयाबीन")
        ) {

            if (humidity >= 80) {

                advisories.push({
                    type: "crop",
                    priority: "medium",
                    icon: "🌱",

                    title:
                        language === "hi"
                            ? "सोयाबीन की निगरानी करें"
                            : "Monitor soybean crop",

                    message:
                        language === "hi"
                            ? "अधिक नमी में सोयाबीन में फफूंद रोग का जोखिम बढ़ सकता है। पत्तियों और पौधों की नियमित जाँच करें।"
                            : "High humidity may increase fungal disease risk in soybean. Monitor leaves and plants regularly."
                });
            }
        }


        // Cotton
        if (
            cropName.includes("cotton") ||
            cropName.includes("कपास") ||
            cropName.includes("कापूस")
        ) {

            if (rain > 0) {

                advisories.push({
                    type: "crop",
                    priority: "medium",
                    icon: "🌱",

                    title:
                        language === "hi"
                            ? "कपास की फसल पर ध्यान दें"
                            : "Monitor cotton crop",

                    message:
                        language === "hi"
                            ? "बारिश के बाद खेत में जलभराव और पौधों की स्थिति की जाँच करें।"
                            : "After rainfall, check the cotton field for waterlogging and crop condition."
                });
            }
        }


        // Sorghum
        if (
            cropName.includes("sorghum") ||
            cropName.includes("jowar") ||
            cropName.includes("ज्वार")
        ) {

            if (rain > 0) {

                advisories.push({
                    type: "crop",
                    priority: "low",
                    icon: "🌾",

                    title:
                        language === "hi"
                            ? "ज्वार की फसल"
                            : "Sorghum crop",

                    message:
                        language === "hi"
                            ? "बारिश के बाद खेत की नमी और जल निकासी की स्थिति जाँचें।"
                            : "After rainfall, check soil moisture and drainage conditions."
                });
            }
        }
    }


    // ==========================================
    // SOIL-SPECIFIC RULES
    // ==========================================

    if (soilType) {

        const soil = soilType.toLowerCase();


        // Black soil
        if (
            soil.includes("black") ||
            soil.includes("काली")
        ) {

            if (rain >= 10) {

                advisories.push({
                    type: "soil",
                    priority: "medium",
                    icon: "🪨",

                    title:
                        language === "hi"
                            ? "काली मिट्टी में जलभराव देखें"
                            : "Monitor black soil for waterlogging",

                    message:
                        language === "hi"
                            ? "भारी बारिश के बाद काली मिट्टी में पानी रुक सकता है। खेत की जल निकासी जाँचें।"
                            : "Black soil may retain water after heavy rainfall. Check field drainage."
                });
            }
        }
    }


    // ==========================================
    // WATER SOURCE
    // ==========================================

    if (
        waterSource &&
        rain > 0
    ) {

        advisories.push({
            type: "irrigation",
            priority: "low",
            icon: "💧",

            title:
                language === "hi"
                    ? "सिंचाई की जाँच करें"
                    : "Review irrigation",

            message:
                language === "hi"
                    ? "बारिश के कारण आज अतिरिक्त सिंचाई की आवश्यकता कम हो सकती है।"
                    : "Rainfall may reduce the need for additional irrigation today."
        });
    }


    // ==========================================
    // GENERAL
    // ==========================================

    if (advisories.length === 0) {

        advisories.push({
            type: "general",
            priority: "low",
            icon: "🌱",

            title:
                language === "hi"
                    ? "मौसम सामान्य है"
                    : "Weather conditions are normal",

            message:
                language === "hi"
                    ? "फसल की नियमित निगरानी और मिट्टी की नमी के अनुसार खेती के कार्य करें।"
                    : "Continue regular crop monitoring and follow soil-moisture conditions."
        });
    }


    return {
        count: advisories.length,
        advisories
    };
};


module.exports = {
    getWeatherAdvisory
};