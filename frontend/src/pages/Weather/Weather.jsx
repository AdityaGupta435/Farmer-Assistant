import { CloudSun, Wind, Droplets, Thermometer, Eye, RefreshCw } from "lucide-react";

import AppLayout from "../../components/layout/AppLayout";
import { useLanguage } from "../../context/LanguageContext";
import "../stub-page.css";

/* =====================================================
   MOCK WEATHER CARDS DATA
===================================================== */

const FORECAST_DAYS = [
  { day: "Mon",  dayHi: "सोम",  icon: "☀️", high: 34, low: 22 },
  { day: "Tue",  dayHi: "मंगल", icon: "🌤️", high: 32, low: 21 },
  { day: "Wed",  dayHi: "बुध",  icon: "⛅", high: 30, low: 20 },
  { day: "Thu",  dayHi: "गुरु", icon: "🌧️", high: 27, low: 19 },
  { day: "Fri",  dayHi: "शुक्र", icon: "🌦️", high: 29, low: 20 },
];


/* =====================================================
   WEATHER PAGE
===================================================== */

function Weather() {
  const { language } = useLanguage();
  const isHindi = language === "hi";

  const pageTitle = isHindi ? "मौसम सलाह" : "Weather Advisory";

  return (
    <AppLayout pageTitle={pageTitle}>
      <div className="stub-page-wrapper">

        <div className="stub-page-header">
          <h2>{isHindi ? "मौसम सलाह" : "Weather Advisory"}</h2>
          <p>
            {isHindi
              ? "अपने खेत के लिए स्थानीय मौसम और कृषि सलाह देखें"
              : "View local weather and farming advisory for your field"}
          </p>
        </div>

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
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
            }}
          >
            <div>
              <div
                style={{
                  fontSize: "var(--text-sm)",
                  opacity: 0.85,
                  marginBottom: "var(--space-1)",
                }}
              >
                📍 {isHindi ? "नागपुर, महाराष्ट्र" : "Nagpur, Maharashtra"}
              </div>
              <div
                style={{
                  fontSize: "3.5rem",
                  fontWeight: "var(--font-bold)",
                  lineHeight: 1,
                }}
              >
                32°C
              </div>
              <div style={{ fontSize: "var(--text-lg)", opacity: 0.9, marginTop: "var(--space-2)" }}>
                {isHindi ? "आंशिक बादल" : "Partly Cloudy"}
              </div>
            </div>
            <div style={{ fontSize: "5rem", lineHeight: 1 }}>🌤️</div>
          </div>

          {/* Stats row */}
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
              { icon: Droplets,    value: "62%",     labelHi: "आर्द्रता",   labelEn: "Humidity" },
              { icon: Wind,        value: "14 km/h", labelHi: "हवा",       labelEn: "Wind" },
              { icon: Eye,         value: "10 km",   labelHi: "दृश्यता",    labelEn: "Visibility" },
              { icon: Thermometer, value: "38°C",    labelHi: "महसूस होता", labelEn: "Feels Like" },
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

        {/* 5-day forecast */}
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
              className="btn btn-secondary btn-sm"
              style={{ display: "flex", alignItems: "center", gap: "var(--space-2)" }}
              disabled
            >
              <RefreshCw size={14} />
              {isHindi ? "अपडेट करें" : "Update"}
            </button>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "var(--space-3)" }}>
            {FORECAST_DAYS.map((day) => (
              <div
                key={day.day}
                style={{
                  textAlign: "center",
                  background: "var(--bg-surface-alt)",
                  borderRadius: "var(--radius-lg)",
                  padding: "var(--space-4) var(--space-2)",
                  border: "1px solid var(--border-subtle)",
                }}
              >
                <div style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)", fontWeight: "var(--font-semibold)" }}>
                  {isHindi ? day.dayHi : day.day}
                </div>
                <div style={{ fontSize: "1.75rem", margin: "var(--space-2) 0" }}>{day.icon}</div>
                <div style={{ fontSize: "var(--text-sm)", fontWeight: "var(--font-bold)", color: "var(--text-primary)" }}>
                  {day.high}°
                </div>
                <div style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)" }}>
                  {day.low}°
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Advisory card */}
        <div
          style={{
            background: "var(--color-success-50)",
            border: "1px solid rgba(34,197,94,0.2)",
            borderRadius: "var(--radius-xl)",
            padding: "var(--space-6)",
          }}
        >
          <div
            style={{
              fontWeight: "var(--font-bold)",
              color: "var(--color-success-700)",
              marginBottom: "var(--space-3)",
            }}
          >
            🌱 {isHindi ? "कृषि सलाह" : "Farming Advisory"}
          </div>
          <p style={{ fontSize: "var(--text-sm)", color: "var(--color-success-700)", lineHeight: "var(--leading-relaxed)" }}>
            {isHindi
              ? "अगले 2 दिनों में बारिश की संभावना है। सिंचाई रोकें और कीटनाशक छिड़काव टालें। बुधवार को मौसम साफ रहेगा — उर्वरक डालने का अच्छा समय होगा।"
              : "Rain is expected in the next 2 days. Avoid irrigation and pesticide spraying. Wednesday will be clear — a good time to apply fertilizers."}
          </p>
        </div>

        {/* Coming soon note */}
        <div
          style={{
            marginTop: "var(--space-6)",
            padding: "var(--space-4) var(--space-6)",
            background: "var(--color-warning-50)",
            border: "1px solid rgba(245,158,11,0.25)",
            borderRadius: "var(--radius-lg)",
            display: "flex",
            alignItems: "center",
            gap: "var(--space-3)",
            fontSize: "var(--text-sm)",
            color: "var(--color-warning-600)",
          }}
        >
          <CloudSun size={18} />
          {isHindi
            ? "लाइव मौसम डेटा जल्द उपलब्ध होगा। अभी यह प्रीव्यू दिखाया गया है।"
            : "Live weather data coming soon. This is a preview layout."}
        </div>

      </div>
    </AppLayout>
  );
}

export default Weather;
