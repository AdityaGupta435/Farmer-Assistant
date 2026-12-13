import { useEffect, useState, useCallback } from "react";
import { Wind, Droplets, Thermometer, CloudRain, RefreshCw } from "lucide-react";

import AppLayout from "../../components/layout/AppLayout";
import { useLanguage } from "../../context/LanguageContext";
import { getAuthSession } from "../../services/storage/authStorage";
import useDashboardData from "../../hooks/useDashboardData";
import { getFarmerWeather } from "../../services/api/api";
import "../stub-page.css";

const DAY_NAMES = {
  en: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  hi: ["रवि", "सोम", "मंगल", "बुध", "गुरु", "शुक्र", "शनि"],
};

function Weather() {
  const { language } = useLanguage();
  const isHindi = language === "hi";
  const authSession = getAuthSession();
  const farmerId = authSession?.user?.id;

  const { selectedFarm } = useDashboardData({ farmerId, language });

  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const lat = selectedFarm?.location?.latitude ?? 21.1458;
  const lon = selectedFarm?.location?.longitude ?? 79.0882;

  const locationLabel = selectedFarm?.location
    ? [selectedFarm.location.village, selectedFarm.location.district, selectedFarm.location.state]
        .filter(Boolean)
        .join(", ")
    : isHindi
      ? "नागपुर, महाराष्ट्र"
      : "Nagpur, Maharashtra";

  const fetchLiveWeather = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      const res = await getFarmerWeather(lat, lon, {
        language,
        soilType: selectedFarm?.soilType,
        waterSource: selectedFarm?.waterSource,
      });
      setWeatherData(res);
    } catch (err) {
      console.error("Live weather error:", err);
      setError(
        isHindi
          ? "लाइव मौसम डेटा लोड नहीं हो सका। कृपया दोबारा प्रयास करें।"
          : "Unable to load live weather data. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, [lat, lon, language, selectedFarm?.soilType, selectedFarm?.waterSource, isHindi]);

  useEffect(() => {
    fetchLiveWeather();
  }, [fetchLiveWeather]);

  const current = weatherData?.weather || {};
  const forecast = weatherData?.forecast || [];
  const advisories = weatherData?.advisory?.advisories || [];

  const getDayLabel = (dateStr) => {
    const d = new Date(dateStr);
    const idx = d.getDay();
    return isHindi ? DAY_NAMES.hi[idx] : DAY_NAMES.en[idx];
  };

  return (
    <AppLayout pageTitle={isHindi ? "मौसम सलाह" : "Weather Advisory"}>
      <div className="stub-page-wrapper">
        <div className="stub-page-header">
          <h2>{isHindi ? "मौसम सलाह" : "Weather Advisory"}</h2>
          <p>
            {isHindi
              ? "अपने खेत के लिए लाइव मौसम और कृषि सलाह देखें"
              : "View live weather and farming advisory for your field"}
          </p>
        </div>

        {error && (
          <div
            style={{
              padding: "var(--space-4)",
              marginBottom: "var(--space-4)",
              borderRadius: "var(--radius-lg)",
              background: "#fef2f2",
              color: "#b91c1c",
              border: "1px solid #fecaca",
            }}
          >
            {error}
          </div>
        )}

        {/* Current weather card */}
        <div
          style={{
            background: "linear-gradient(135deg, var(--color-info-600), #0ea5e9)",
            borderRadius: "var(--radius-xl)",
            padding: "var(--space-8)",
            color: "#fff",
            marginBottom: "var(--space-6)",
            boxShadow: "var(--shadow-lg)",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <div style={{ fontSize: "var(--text-sm)", opacity: 0.85, marginBottom: "var(--space-1)" }}>
                📍 {locationLabel}
              </div>
              <div style={{ fontSize: "3.5rem", fontWeight: "var(--font-bold)", lineHeight: 1 }}>
                {loading
                  ? "..."
                  : current.temperature != null
                    ? `${Math.round(current.temperature)}°C`
                    : "—"}
              </div>
              <div style={{ fontSize: "var(--text-lg)", opacity: 0.9, marginTop: "var(--space-2)" }}>
                {loading
                  ? isHindi ? "लोड हो रहा है..." : "Loading..."
                  : isHindi
                    ? current.descriptionHi || "मौसम"
                    : current.description || "Weather"}
              </div>
            </div>
            <div style={{ fontSize: "4.5rem", lineHeight: 1 }}>{current.icon || "🌤️"}</div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "var(--space-4)",
              marginTop: "var(--space-6)",
              paddingTop: "var(--space-6)",
              borderTop: "1px solid rgba(255,255,255,0.2)",
            }}
          >
            {[
              {
                icon: Droplets,
                value: current.humidity != null ? `${current.humidity}%` : "—",
                labelHi: "आर्द्रता",
                labelEn: "Humidity",
              },
              {
                icon: Wind,
                value: current.windSpeed != null ? `${current.windSpeed} km/h` : "—",
                labelHi: "हवा",
                labelEn: "Wind",
              },
              {
                icon: CloudRain,
                value: current.rain != null ? `${current.rain} mm` : "0 mm",
                labelHi: "बारिश",
                labelEn: "Rain",
              },
              {
                icon: Thermometer,
                value: current.feelsLike != null ? `${Math.round(current.feelsLike)}°C` : "—",
                labelHi: "महसूस होता",
                labelEn: "Feels Like",
              },
            ].map((stat) => (
              <div key={stat.labelEn} style={{ textAlign: "center" }}>
                <stat.icon size={18} style={{ margin: "0 auto var(--space-1)" }} />
                <div style={{ fontSize: "var(--text-base)", fontWeight: "var(--font-bold)" }}>
                  {stat.value}
                </div>
                <div style={{ fontSize: "var(--text-xs)", opacity: 0.8 }}>
                  {isHindi ? stat.labelHi : stat.labelEn}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 5-day live forecast */}
        <div className="stub-form-card">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "var(--space-4)",
            }}
          >
            <strong style={{ fontSize: "var(--text-lg)", fontWeight: "var(--font-bold)" }}>
              {isHindi ? "5 दिन का पूर्वानुमान" : "5-Day Forecast"}
            </strong>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              style={{ display: "flex", alignItems: "center", gap: "var(--space-2)" }}
              onClick={fetchLiveWeather}
              disabled={loading}
            >
              <RefreshCw size={14} />
              {loading
                ? isHindi ? "अपडेट हो रहा..." : "Updating..."
                : isHindi ? "अपडेट करें" : "Update"}
            </button>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "var(--space-3)" }}>
            {forecast.map((day) => (
              <div
                key={day.date}
                style={{
                  textAlign: "center",
                  background: "var(--bg-surface-alt)",
                  borderRadius: "var(--radius-lg)",
                  padding: "var(--space-4) var(--space-2)",
                  border: "1px solid var(--border-subtle)",
                }}
              >
                <div style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)", fontWeight: "var(--font-semibold)" }}>
                  {getDayLabel(day.date)}
                </div>
                <div style={{ fontSize: "1.75rem", margin: "var(--space-2) 0" }}>{day.icon}</div>
                <div style={{ fontSize: "var(--text-sm)", fontWeight: "var(--font-bold)", color: "var(--text-primary)" }}>
                  {day.high != null ? `${day.high}°` : "—"}
                </div>
                <div style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)" }}>
                  {day.low != null ? `${day.low}°` : "—"}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Live farming advisories */}
        <div
          style={{
            background: "var(--color-success-50)",
            border: "1px solid rgba(34,197,94,0.2)",
            borderRadius: "var(--radius-xl)",
            padding: "var(--space-6)",
          }}
        >
          <div style={{ fontWeight: "var(--font-bold)", color: "var(--color-success-700)", marginBottom: "var(--space-3)" }}>
            🌱 {isHindi ? "कृषि सलाह" : "Farming Advisory"}
          </div>

          {advisories.length > 0 ? (
            <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
              {advisories.map((adv, idx) => (
                <div key={idx} style={{ fontSize: "var(--text-sm)", color: "var(--color-success-700)", lineHeight: "var(--leading-relaxed)" }}>
                  <strong>{adv.icon} {adv.title}: </strong>
                  {adv.message}
                </div>
              ))}
            </div>
          ) : (
            <p style={{ fontSize: "var(--text-sm)", color: "var(--color-success-700)" }}>
              {isHindi ? "मौसम सामान्य है। नियमित खेती कार्य जारी रखें।" : "Weather is normal. Continue regular farming activities."}
            </p>
          )}
        </div>
      </div>
    </AppLayout>
  );
}

export default Weather;