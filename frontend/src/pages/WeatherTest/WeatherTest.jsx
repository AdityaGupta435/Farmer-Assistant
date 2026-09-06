import { useState } from "react";

import {
    getFarmerWeather
} from "../../services/api/api";


function WeatherTest() {

    const [weather, setWeather] =
        useState(null);

    const [loading, setLoading] =
        useState(false);

    const [error, setError] =
        useState("");


    const handleWeatherTest = async () => {

        try {

            setLoading(true);
            setError("");


            const result =
                await getFarmerWeather(
                    21.1458,
                    79.0882
                );


            console.log(
                "Weather result:",
                result
            );


            setWeather(result);

        } catch (error) {

            console.error(error);

            setError(
                error.message ||
                "Weather fetch failed"
            );

        } finally {

            setLoading(false);

        }
    };


    return (
        <div>

            <h1>
                Weather Test
            </h1>


            <button
                onClick={handleWeatherTest}
                disabled={loading}
            >
                {loading
                    ? "Loading..."
                    : "Get Weather"}
            </button>


            {error && (
                <p>
                    {error}
                </p>
            )}


            {weather && (
                <pre>
                    {JSON.stringify(
                        weather,
                        null,
                        2
                    )}
                </pre>
            )}

        </div>
    );
}


export default WeatherTest;