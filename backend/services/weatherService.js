const getWeather = async (latitude, longitude) => {
    if (
        latitude === undefined ||
        longitude === undefined
    ) {
        throw new Error(
            "Latitude and longitude are required"
        );
    }

    const url =
        `https://api.open-meteo.com/v1/forecast` +
        `?latitude=${encodeURIComponent(latitude)}` +
        `&longitude=${encodeURIComponent(longitude)}` +
        `&current=temperature_2m,relative_humidity_2m,precipitation,rain,weather_code,wind_speed_10m` +
        `&timezone=auto`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(
            `Weather API failed with status ${response.status}`
        );
    }

    const data = await response.json();

    return {
        success: true,

        source: "open-meteo",

        location: {
            latitude,
            longitude,
            timezone: data.timezone
        },

        weather: {
            temperature:
                data.current?.temperature_2m ?? null,

            humidity:
                data.current?.relative_humidity_2m ?? null,

            precipitation:
                data.current?.precipitation ?? null,

            rain:
                data.current?.rain ?? null,

            weatherCode:
                data.current?.weather_code ?? null,

            windSpeed:
                data.current?.wind_speed_10m ?? null,

            time:
                data.current?.time ?? null
        }
    };
};


module.exports = {
    getWeather
};