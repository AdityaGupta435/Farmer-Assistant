const getWeatherCondition = (code) => {
  if (code === 0) return { en: "Clear Sky", hi: "साफ़ आसमान", icon: "☀️" };
  if ([1, 2].includes(code)) return { en: "Partly Cloudy", hi: "आंशिक बादल", icon: "🌤️" };
  if (code === 3) return { en: "Overcast", hi: "घने बादल", icon: "☁️" };
  if ([45, 48].includes(code)) return { en: "Foggy", hi: "कोहरा", icon: "🌫️" };
  if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code))
    return { en: "Rain", hi: "बारिश", icon: "🌧️" };
  if ([95, 96, 99].includes(code))
    return { en: "Thunderstorm", hi: "आंधी-तूफ़ान", icon: "⛈️" };
  return { en: "Cloudy", hi: "बादल", icon: "⛅" };
};

const getWeather = async (latitude, longitude) => {
  if (latitude === undefined || longitude === undefined) {
    throw new Error("Latitude and longitude are required");
  }

  const url =
    `https://api.open-meteo.com/v1/forecast` +
    `?latitude=${encodeURIComponent(latitude)}` +
    `&longitude=${encodeURIComponent(longitude)}` +
    `&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,rain,weather_code,wind_speed_10m` +
    `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum` +
    `&forecast_days=5` +
    `&timezone=auto`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Weather API failed with status ${response.status}`);
  }

  const data = await response.json();
  const currentCode = data.current?.weather_code ?? null;
  const condition = getWeatherCondition(currentCode);

  const daily = data.daily || {};
  const forecast = (daily.time || []).map((date, idx) => {
    const cond = getWeatherCondition(daily.weather_code?.[idx]);
    return {
      date,
      weatherCode: daily.weather_code?.[idx] ?? null,
      icon: cond.icon,
      conditionEn: cond.en,
      conditionHi: cond.hi,
      high: daily.temperature_2m_max?.[idx] != null ? Math.round(daily.temperature_2m_max[idx]) : null,
      low: daily.temperature_2m_min?.[idx] != null ? Math.round(daily.temperature_2m_min[idx]) : null,
      rain: daily.precipitation_sum?.[idx] ?? 0,
    };
  });

  return {
    success: true,
    source: "open-meteo",
    location: {
      latitude,
      longitude,
      timezone: data.timezone,
    },
    weather: {
      temperature: data.current?.temperature_2m ?? null,
      feelsLike: data.current?.apparent_temperature ?? null,
      humidity: data.current?.relative_humidity_2m ?? null,
      precipitation: data.current?.precipitation ?? null,
      rain: data.current?.rain ?? null,
      weatherCode: currentCode,
      description: condition.en,
      descriptionHi: condition.hi,
      icon: condition.icon,
      windSpeed: data.current?.wind_speed_10m ?? null,
      time: data.current?.time ?? null,
    },
    forecast,
  };
};

module.exports = {
  getWeather,
};