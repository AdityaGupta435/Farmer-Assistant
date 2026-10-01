import { useState } from "react";
import { FlaskConical, Leaf, Sprout } from "lucide-react";

import AppLayout from "../../components/layout/AppLayout";
import { useLanguage } from "../../context/LanguageContext";
import "../stub-page.css";

/* =====================================================
   FERTILIZER PAGE
===================================================== */

const SOIL_TYPES = [
  { value: "loamy",  labelHi: "दोमट मिट्टी",  labelEn: "Loamy Soil" },
  { value: "clay",   labelHi: "चिकनी मिट्टी", labelEn: "Clay Soil" },
  { value: "sandy",  labelHi: "बलुई मिट्टी",  labelEn: "Sandy Soil" },
  { value: "black",  labelHi: "काली मिट्टी",  labelEn: "Black Soil" },
  { value: "red",    labelHi: "लाल मिट्टी",   labelEn: "Red Soil" },
];

const CROPS = [
  { value: "wheat",  labelHi: "गेहूँ",   labelEn: "Wheat" },
  { value: "rice",   labelHi: "चावल",    labelEn: "Rice" },
  { value: "cotton", labelHi: "कपास",    labelEn: "Cotton" },
  { value: "corn",   labelHi: "मक्का",   labelEn: "Corn/Maize" },
  { value: "soya",   labelHi: "सोयाबीन", labelEn: "Soybean" },
  { value: "sugarcane", labelHi: "गन्ना", labelEn: "Sugarcane" },
];


function FertilizerPage() {
  const { language } = useLanguage();
  const isHindi = language === "hi";

  const [soilType, setSoilType] = useState("");
  const [crop, setCrop]         = useState("");

  const pageTitle = isHindi ? "खाद सिफ़ारिश" : "Fertilizer Recommendation";

  return (
    <AppLayout pageTitle={pageTitle}>
      <div className="stub-page-wrapper">

        <div className="stub-page-header">
          <h2>{isHindi ? "खाद सिफ़ारिश" : "Fertilizer Recommendation"}</h2>
          <p>
            {isHindi
              ? "मिट्टी और फसल के अनुसार सबसे उपयुक्त खाद जानें"
              : "Get the most suitable fertilizer based on your soil and crop"}
          </p>
        </div>

        {/* Form card */}
        <div className="stub-form-card">
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "var(--space-3)",
              marginBottom: "var(--space-6)",
            }}
          >
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: "var(--radius-md)",
                background: "var(--brand-light)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "var(--brand-primary)",
              }}
            >
              <FlaskConical size={20} />
            </div>
            <strong style={{ fontSize: "var(--text-lg)" }}>
              {isHindi ? "जानकारी भरें" : "Enter Details"}
            </strong>
          </div>

          <div className="stub-form-grid">
            {/* Soil type */}
            <div className="stub-form-group">
              <label className="form-label">
                {isHindi ? "मिट्टी का प्रकार" : "Soil Type"}
              </label>
              <select
                className="form-input"
                value={soilType}
                onChange={(e) => setSoilType(e.target.value)}
              >
                <option value="">
                  {isHindi ? "मिट्टी चुनें..." : "Select soil type..."}
                </option>
                {SOIL_TYPES.map((s) => (
                  <option key={s.value} value={s.value}>
                    {isHindi ? s.labelHi : s.labelEn}
                  </option>
                ))}
              </select>
            </div>

            {/* Crop */}
            <div className="stub-form-group">
              <label className="form-label">
                {isHindi ? "फसल का प्रकार" : "Crop Type"}
              </label>
              <select
                className="form-input"
                value={crop}
                onChange={(e) => setCrop(e.target.value)}
              >
                <option value="">
                  {isHindi ? "फसल चुनें..." : "Select crop..."}
                </option>
                {CROPS.map((c) => (
                  <option key={c.value} value={c.value}>
                    {isHindi ? c.labelHi : c.labelEn}
                  </option>
                ))}
              </select>
            </div>

            {/* Area */}
            <div className="stub-form-group">
              <label className="form-label">
                {isHindi ? "खेत का क्षेत्रफल (एकड़)" : "Field Area (Acres)"}
              </label>
              <input
                type="number"
                className="form-input"
                placeholder={isHindi ? "जैसे: 2.5" : "e.g. 2.5"}
                min="0"
              />
            </div>

            {/* Season */}
            <div className="stub-form-group">
              <label className="form-label">
                {isHindi ? "मौसम" : "Season"}
              </label>
              <select className="form-input">
                <option value="">{isHindi ? "मौसम चुनें..." : "Select season..."}</option>
                <option value="kharif">{isHindi ? "खरीफ (जून–अक्तूबर)" : "Kharif (Jun–Oct)"}</option>
                <option value="rabi">{isHindi ? "रबी (नवंबर–मार्च)" : "Rabi (Nov–Mar)"}</option>
                <option value="zaid">{isHindi ? "जायद (अप्रैल–जून)" : "Zaid (Apr–Jun)"}</option>
              </select>
            </div>
          </div>

          <button className="btn btn-primary btn-full" style={{ marginTop: "var(--space-6)" }} disabled>
            <FlaskConical size={16} />
            {isHindi ? "सिफ़ारिश देखें (जल्द उपलब्ध)" : "Get Recommendation (Coming Soon)"}
          </button>
        </div>

        {/* Placeholder result */}
        <div className="stub-result-card">
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: "var(--radius-full)",
              background: "var(--brand-light)",
              border: "2px solid var(--brand-border)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "var(--brand-primary)",
            }}
          >
            <Leaf size={24} />
          </div>
          <div
            style={{
              fontWeight: "var(--font-semibold)",
              color: "var(--text-secondary)",
              fontSize: "var(--text-base)",
            }}
          >
            {isHindi
              ? "जानकारी भरने के बाद खाद सिफ़ारिश यहाँ दिखेगी"
              : "Fertilizer recommendation will appear here after filling details"}
          </div>
          <div
            style={{
              display: "flex",
              gap: "var(--space-3)",
              flexWrap: "wrap",
              justifyContent: "center",
            }}
          >
            {["NPK 20-20-0", "यूरिया / Urea", "DAP"].map((tag) => (
              <span
                key={tag}
                style={{
                  padding: "var(--space-1) var(--space-4)",
                  background: "var(--color-neutral-200)",
                  borderRadius: "var(--radius-full)",
                  fontSize: "var(--text-xs)",
                  color: "var(--text-muted)",
                  fontWeight: "var(--font-semibold)",
                  border: "1px dashed var(--border-default)",
                }}
              >
                {tag}
              </span>
            ))}
          </div>
          <span className="stub-badge">
            <Sprout size={11} />
            {isHindi ? "AI सिफ़ारिश — जल्द आ रहा है" : "AI Recommendation — Coming Soon"}
          </span>
        </div>

      </div>
    </AppLayout>
  );
}

export default FertilizerPage;
