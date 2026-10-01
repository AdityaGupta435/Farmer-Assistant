import { Bell, CheckCircle, Clock, Trash2 } from "lucide-react";

import AppLayout from "../../components/layout/AppLayout";
import { useLanguage } from "../../context/LanguageContext";
import "../stub-page.css";

/* =====================================================
   ALERTS PAGE
===================================================== */

function Alerts() {
  const { language } = useLanguage();
  const isHindi = language === "hi";

  const pageTitle = isHindi ? "अलर्ट और रिमाइंडर" : "Alerts & Reminders";

  return (
    <AppLayout pageTitle={pageTitle}>
      <div className="stub-page-wrapper">

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "var(--space-6)",
          }}
        >
          <div>
            <h2
              style={{
                fontSize: "var(--text-2xl)",
                fontWeight: "var(--font-bold)",
                color: "var(--text-primary)",
              }}
            >
              {isHindi ? "अलर्ट और रिमाइंडर" : "Alerts & Reminders"}
            </h2>
            <p style={{ fontSize: "var(--text-sm)", color: "var(--text-muted)", marginTop: "var(--space-1)" }}>
              {isHindi
                ? "फसल, मौसम और सरकारी योजनाओं के अलर्ट"
                : "Alerts for crop, weather, and government schemes"}
            </p>
          </div>
          <button className="btn btn-primary btn-sm" disabled>
            <Bell size={14} />
            {isHindi ? "नया अलर्ट" : "New Alert"}
          </button>
        </div>

        {/* Filter chips */}
        <div className="stub-chips-row" style={{ marginBottom: "var(--space-6)" }}>
          {[
            { hi: "सभी",      en: "All" },
            { hi: "मौसम",     en: "Weather" },
            { hi: "फसल",      en: "Crop" },
            { hi: "सरकारी",   en: "Gov. Schemes" },
            { hi: "सिंचाई",   en: "Irrigation" },
          ].map((chip, i) => (
            <button
              key={chip.en}
              className="stub-chip"
              disabled
              style={i === 0 ? {
                background: "var(--brand-light)",
                borderColor: "var(--brand-border)",
                color: "var(--brand-primary)",
              } : {}}
            >
              {isHindi ? chip.hi : chip.en}
            </button>
          ))}
        </div>

        {/* Empty state */}
        <div
          style={{
            background: "var(--bg-surface)",
            border: "1px solid var(--border-subtle)",
            borderRadius: "var(--radius-xl)",
            boxShadow: "var(--shadow-sm)",
          }}
        >
          <div className="stub-empty-state">
            <div className="stub-empty-state-icon">
              <Bell size={36} />
            </div>
            <div className="stub-empty-state-title">
              {isHindi ? "कोई अलर्ट नहीं" : "No Alerts Yet"}
            </div>
            <p className="stub-empty-state-desc">
              {isHindi
                ? "अभी कोई अलर्ट नहीं है। जैसे ही मौसम, फसल या सरकारी योजना में कोई महत्वपूर्ण बदलाव होगा, आपको यहाँ अलर्ट मिलेगा।"
                : "No alerts right now. You'll be notified here when there are important changes in weather, crop conditions, or government schemes."}
            </p>
            <button className="btn btn-secondary btn-sm" disabled>
              <Clock size={14} />
              {isHindi ? "रिमाइंडर सेट करें (जल्द उपलब्ध)" : "Set a Reminder (Coming Soon)"}
            </button>
          </div>
        </div>

        {/* Preview alert items (faded) */}
        <div style={{ marginTop: "var(--space-6)" }}>
          <p
            style={{
              fontSize: "var(--text-xs)",
              color: "var(--text-muted)",
              fontWeight: "var(--font-semibold)",
              textTransform: "uppercase",
              letterSpacing: "0.06em",
              marginBottom: "var(--space-3)",
            }}
          >
            {isHindi ? "पूर्वावलोकन (नमूना अलर्ट)" : "Preview (Sample Alerts)"}
          </p>
          {[
            {
              icon: "🌧️",
              titleHi: "बारिश की संभावना — कल",
              titleEn: "Rain Expected — Tomorrow",
              descHi: "नागपुर क्षेत्र में भारी वर्षा की संभावना। सिंचाई रोकें।",
              descEn: "Heavy rainfall expected in Nagpur region. Pause irrigation.",
              timeHi: "2 घंटे पहले",
              timeEn: "2 hours ago",
              type: "weather",
            },
            {
              icon: "🌱",
              titleHi: "PM किसान योजना — नई किश्त",
              titleEn: "PM Kisan — New Instalment",
              descHi: "₹2000 की नई किश्त जारी हो गई है। अपना बैंक खाता जाँचें।",
              descEn: "New ₹2000 instalment released. Check your bank account.",
              timeHi: "1 दिन पहले",
              timeEn: "1 day ago",
              type: "scheme",
            },
          ].map((alert) => (
            <div
              key={alert.titleEn}
              style={{
                display: "flex",
                gap: "var(--space-4)",
                background: "var(--bg-surface)",
                border: "1px solid var(--border-subtle)",
                borderRadius: "var(--radius-lg)",
                padding: "var(--space-4) var(--space-5)",
                marginBottom: "var(--space-3)",
                opacity: 0.5,
                boxShadow: "var(--shadow-xs)",
              }}
            >
              <div style={{ fontSize: "1.75rem", flexShrink: 0 }}>{alert.icon}</div>
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontWeight: "var(--font-semibold)",
                    fontSize: "var(--text-base)",
                    marginBottom: "var(--space-1)",
                  }}
                >
                  {isHindi ? alert.titleHi : alert.titleEn}
                </div>
                <p style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)" }}>
                  {isHindi ? alert.descHi : alert.descEn}
                </p>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "var(--space-2)",
                    marginTop: "var(--space-2)",
                    fontSize: "var(--text-xs)",
                    color: "var(--text-muted)",
                  }}
                >
                  <Clock size={11} />
                  {isHindi ? alert.timeHi : alert.timeEn}
                </div>
              </div>
              <div style={{ display: "flex", gap: "var(--space-2)", flexShrink: 0 }}>
                <button className="btn btn-ghost btn-sm" disabled style={{ padding: "var(--space-2)" }}>
                  <CheckCircle size={16} />
                </button>
                <button className="btn btn-ghost btn-sm" disabled style={{ padding: "var(--space-2)" }}>
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
          <p
            style={{
              fontSize: "var(--text-xs)",
              color: "var(--text-muted)",
              textAlign: "center",
              fontStyle: "italic",
            }}
          >
            {isHindi ? "ये नमूना अलर्ट हैं — असली अलर्ट जल्द उपलब्ध होंगे।" : "These are sample alerts — live alerts coming soon."}
          </p>
        </div>

      </div>
    </AppLayout>
  );
}

export default Alerts;
