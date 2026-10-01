import { Droplets, Clock, Calendar, Gauge } from "lucide-react";

import AppLayout from "../../components/layout/AppLayout";
import { useLanguage } from "../../context/LanguageContext";
import "../stub-page.css";

/* =====================================================
   IRRIGATION ADVISORY PAGE
===================================================== */

const TIPS = [
  {
    icon: "🌅",
    titleHi: "सुबह सिंचाई करें",
    titleEn: "Water in the Morning",
    descHi: "सुबह 6–9 बजे सिंचाई करने से वाष्पीकरण कम होता है और पानी की बचत होती है।",
    descEn: "Irrigating between 6–9 AM reduces evaporation and saves water.",
  },
  {
    icon: "💧",
    titleHi: "ड्रिप सिंचाई",
    titleEn: "Drip Irrigation",
    descHi: "ड्रिप विधि से 40–60% पानी की बचत होती है और पौधों को सीधे जड़ तक पानी मिलता है।",
    descEn: "Drip irrigation saves 40–60% water and delivers moisture directly to the root zone.",
  },
  {
    icon: "🌧️",
    titleHi: "बारिश के बाद रुकें",
    titleEn: "Skip After Rainfall",
    descHi: "बारिश के बाद 2–3 दिन सिंचाई न करें। नमी की जाँच करें।",
    descEn: "Avoid irrigating for 2–3 days after rain. Check soil moisture first.",
  },
];


function IrrigationPage() {
  const { language } = useLanguage();
  const isHindi = language === "hi";

  const pageTitle = isHindi ? "सिंचाई सलाह" : "Irrigation Advisory";

  return (
    <AppLayout pageTitle={pageTitle}>
      <div className="stub-page-wrapper">

        <div className="stub-page-header">
          <h2>{isHindi ? "सिंचाई सलाह" : "Irrigation Advisory"}</h2>
          <p>
            {isHindi
              ? "अपनी फसल और मौसम के अनुसार सिंचाई की सही योजना बनाएं"
              : "Plan the right irrigation schedule for your crop and weather"}
          </p>
        </div>

        {/* Quick stats row */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "var(--space-4)",
            marginBottom: "var(--space-6)",
          }}
        >
          {[
            { icon: Gauge,    value: "68%",   labelHi: "मिट्टी नमी",   labelEn: "Soil Moisture", color: "var(--color-info-500)" },
            { icon: Clock,    value: "6h",    labelHi: "अंतिम सिंचाई", labelEn: "Last Irrigated", color: "var(--color-success-500)" },
            { icon: Calendar, value: "2 दिन", labelHi: "अगली सिंचाई",  labelEn: "Next Watering",  color: "var(--brand-primary)" },
          ].map((stat) => (
            <div
              key={stat.labelEn}
              className="stub-form-card"
              style={{ marginBottom: 0, textAlign: "center", padding: "var(--space-5)" }}
            >
              <stat.icon
                size={24}
                style={{ color: stat.color, margin: "0 auto var(--space-2)" }}
              />
              <div
                style={{
                  fontSize: "var(--text-2xl)",
                  fontWeight: "var(--font-bold)",
                  color: "var(--text-primary)",
                }}
              >
                {stat.value}
              </div>
              <div style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)", marginTop: 2 }}>
                {isHindi ? stat.labelHi : stat.labelEn}
              </div>
            </div>
          ))}
        </div>

        {/* Tips */}
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)" }}>
          <strong style={{ fontSize: "var(--text-lg)" }}>
            {isHindi ? "सिंचाई के सुझाव" : "Irrigation Tips"}
          </strong>
          {TIPS.map((tip) => (
            <div
              key={tip.titleEn}
              style={{
                display: "flex",
                gap: "var(--space-4)",
                background: "var(--bg-surface)",
                border: "1px solid var(--border-subtle)",
                borderRadius: "var(--radius-lg)",
                padding: "var(--space-5)",
                boxShadow: "var(--shadow-xs)",
              }}
            >
              <div style={{ fontSize: "2rem", lineHeight: 1, flexShrink: 0 }}>{tip.icon}</div>
              <div>
                <div
                  style={{
                    fontWeight: "var(--font-semibold)",
                    fontSize: "var(--text-base)",
                    marginBottom: "var(--space-1)",
                  }}
                >
                  {isHindi ? tip.titleHi : tip.titleEn}
                </div>
                <p
                  style={{
                    fontSize: "var(--text-sm)",
                    color: "var(--text-secondary)",
                    lineHeight: "var(--leading-relaxed)",
                  }}
                >
                  {isHindi ? tip.descHi : tip.descEn}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Coming soon */}
        <div
          style={{
            marginTop: "var(--space-8)",
            padding: "var(--space-4) var(--space-6)",
            background: "var(--color-info-50)",
            border: "1px solid rgba(59,130,246,0.2)",
            borderRadius: "var(--radius-lg)",
            display: "flex",
            alignItems: "center",
            gap: "var(--space-3)",
            fontSize: "var(--text-sm)",
            color: "var(--color-info-600)",
          }}
        >
          <Droplets size={18} />
          {isHindi
            ? "AI-आधारित सिंचाई कार्यक्रम और ड्रिप ऑटोमेशन जल्द उपलब्ध होगा।"
            : "AI-based irrigation scheduling and drip automation coming soon."}
        </div>

      </div>
    </AppLayout>
  );
}

export default IrrigationPage;
