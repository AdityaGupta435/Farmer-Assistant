import { Bug, Search, AlertTriangle, Shield } from "lucide-react";

import AppLayout from "../../components/layout/AppLayout";
import { useLanguage } from "../../context/LanguageContext";
import "../stub-page.css";

/* =====================================================
   PEST MANAGEMENT PAGE
===================================================== */

const COMMON_PESTS = [
  {
    emoji: "🐛",
    nameHi: "तना छेदक (Stem Borer)",
    nameEn: "Stem Borer",
    cropsHi: "धान, मक्का, गन्ना",
    cropsEn: "Rice, Maize, Sugarcane",
    severityHi: "उच्च",
    severityEn: "High",
    severityColor: "var(--color-error-600)",
    severityBg: "var(--color-error-50)",
  },
  {
    emoji: "🦗",
    nameHi: "सफेद मक्खी (Whitefly)",
    nameEn: "Whitefly",
    cropsHi: "कपास, टमाटर, सोयाबीन",
    cropsEn: "Cotton, Tomato, Soybean",
    severityHi: "मध्यम",
    severityEn: "Medium",
    severityColor: "var(--color-warning-600)",
    severityBg: "var(--color-warning-50)",
  },
  {
    emoji: "🐜",
    nameHi: "माहू (Aphid)",
    nameEn: "Aphid",
    cropsHi: "गेहूँ, सरसों, मटर",
    cropsEn: "Wheat, Mustard, Peas",
    severityHi: "मध्यम",
    severityEn: "Medium",
    severityColor: "var(--color-warning-600)",
    severityBg: "var(--color-warning-50)",
  },
  {
    emoji: "🌿",
    nameHi: "टिड्डा (Locust)",
    nameEn: "Locust",
    cropsHi: "सभी फसलें",
    cropsEn: "All Crops",
    severityHi: "बहुत उच्च",
    severityEn: "Very High",
    severityColor: "var(--color-error-700)",
    severityBg: "var(--color-error-50)",
  },
];


function PestManagement() {
  const { language } = useLanguage();
  const isHindi = language === "hi";

  const pageTitle = isHindi ? "कीट प्रबंधन" : "Pest Management";

  return (
    <AppLayout pageTitle={pageTitle}>
      <div className="stub-page-wrapper">

        <div className="stub-page-header">
          <h2>{isHindi ? "कीट प्रबंधन" : "Pest Management"}</h2>
          <p>
            {isHindi
              ? "फसल में कीट-रोग पहचानें और उचित उपाय जानें"
              : "Identify pests in your crop and find the right treatment"}
          </p>
        </div>

        {/* Search bar (disabled) */}
        <div
          style={{
            display: "flex",
            gap: "var(--space-3)",
            marginBottom: "var(--space-6)",
          }}
        >
          <div
            style={{
              flex: 1,
              display: "flex",
              alignItems: "center",
              gap: "var(--space-3)",
              background: "var(--bg-surface)",
              border: "1.5px solid var(--border-default)",
              borderRadius: "var(--radius-md)",
              padding: "var(--space-3) var(--space-4)",
            }}
          >
            <Search size={18} style={{ color: "var(--text-muted)", flexShrink: 0 }} />
            <input
              className="form-input"
              style={{ border: "none", padding: 0, background: "transparent" }}
              placeholder={
                isHindi ? "कीट खोजें... (जल्द उपलब्ध)" : "Search pests... (coming soon)"
              }
              disabled
            />
          </div>
          <button className="btn btn-secondary" disabled>
            <Bug size={16} />
            {isHindi ? "फोटो से पहचानें" : "Identify by Photo"}
          </button>
        </div>

        {/* Chips row */}
        <div className="stub-chips-row" style={{ marginBottom: "var(--space-6)" }}>
          {[
            { hi: "सभी",     en: "All" },
            { hi: "धान",     en: "Rice" },
            { hi: "गेहूँ",   en: "Wheat" },
            { hi: "कपास",    en: "Cotton" },
            { hi: "सब्जियाँ", en: "Vegetables" },
          ].map((chip) => (
            <button key={chip.en} className="stub-chip" disabled>
              {isHindi ? chip.hi : chip.en}
            </button>
          ))}
        </div>

        {/* Alert banner */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "var(--space-3)",
            background: "var(--color-warning-50)",
            border: "1px solid rgba(245,158,11,0.25)",
            borderRadius: "var(--radius-lg)",
            padding: "var(--space-4) var(--space-5)",
            marginBottom: "var(--space-6)",
            fontSize: "var(--text-sm)",
            color: "var(--color-warning-600)",
          }}
        >
          <AlertTriangle size={18} style={{ flexShrink: 0 }} />
          {isHindi
            ? "इस सीज़न में तना छेदक का प्रकोप बढ़ा है — धान उत्पादकों के लिए अलर्ट।"
            : "Stem borer incidence is elevated this season — alert for rice growers."}
        </div>

        {/* Pest list */}
        <strong style={{ fontSize: "var(--text-lg)", display: "block", marginBottom: "var(--space-4)" }}>
          {isHindi ? "सामान्य कीट" : "Common Pests"}
        </strong>
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
          {COMMON_PESTS.map((pest) => (
            <div
              key={pest.nameEn}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "var(--space-4)",
                background: "var(--bg-surface)",
                border: "1px solid var(--border-subtle)",
                borderRadius: "var(--radius-lg)",
                padding: "var(--space-4) var(--space-5)",
                boxShadow: "var(--shadow-xs)",
              }}
            >
              <div style={{ fontSize: "2rem", flexShrink: 0 }}>{pest.emoji}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: "var(--font-semibold)", fontSize: "var(--text-base)" }}>
                  {isHindi ? pest.nameHi : pest.nameEn}
                </div>
                <div style={{ fontSize: "var(--text-sm)", color: "var(--text-muted)", marginTop: 2 }}>
                  {isHindi ? pest.cropsHi : pest.cropsEn}
                </div>
              </div>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "var(--space-1)",
                  padding: "var(--space-1) var(--space-3)",
                  borderRadius: "var(--radius-full)",
                  fontSize: "var(--text-xs)",
                  fontWeight: "var(--font-semibold)",
                  color: pest.severityColor,
                  background: pest.severityBg,
                }}
              >
                <Shield size={10} />
                {isHindi ? pest.severityHi : pest.severityEn}
              </span>
            </div>
          ))}
        </div>

        {/* Coming soon */}
        <div
          style={{
            marginTop: "var(--space-8)",
            padding: "var(--space-4) var(--space-6)",
            background: "var(--color-primary-50)",
            border: "1.5px dashed var(--brand-border)",
            borderRadius: "var(--radius-lg)",
            display: "flex",
            alignItems: "center",
            gap: "var(--space-3)",
            fontSize: "var(--text-sm)",
            color: "var(--brand-primary)",
          }}
        >
          <Bug size={18} />
          {isHindi
            ? "फोटो से कीट पहचान और AI उपचार सुझाव जल्द उपलब्ध होंगे।"
            : "Photo-based pest identification and AI treatment suggestions coming soon."}
        </div>

      </div>
    </AppLayout>
  );
}

export default PestManagement;
