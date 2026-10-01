import { Settings as SettingsIcon, Languages, Bell, Moon, Shield, Info, ChevronRight } from "lucide-react";

import AppLayout from "../../components/layout/AppLayout";
import { useLanguage } from "../../context/LanguageContext";
import "../stub-page.css";

/* =====================================================
   SETTINGS PAGE
===================================================== */

function Settings() {
  const { language, setLanguage } = useLanguage();
  const isHindi = language === "hi";

  const pageTitle = isHindi ? "सेटिंग" : "Settings";

  return (
    <AppLayout pageTitle={pageTitle}>
      <div className="stub-page-wrapper">

        <div className="stub-page-header">
          <h2>{isHindi ? "सेटिंग" : "Settings"}</h2>
          <p>
            {isHindi
              ? "ऐप की भाषा, अलर्ट और प्राथमिकताएं बदलें"
              : "Change app language, alerts, and preferences"}
          </p>
        </div>


        {/* ── Language ── */}
        <div className="stub-settings-section">
          <div className="stub-settings-section-title">
            {isHindi ? "भाषा / Language" : "Language"}
          </div>
          <div className="stub-settings-row">
            <div className="stub-settings-row-label">
              <strong>
                {isHindi ? "ऐप की भाषा" : "App Language"}
              </strong>
              <span>
                {isHindi ? "हिंदी या अंग्रेजी चुनें" : "Choose Hindi or English"}
              </span>
            </div>
            <div className="stub-lang-toggle">
              <button
                className={`stub-lang-btn ${isHindi ? "active" : ""}`}
                onClick={() => setLanguage("hi")}
              >
                हि
              </button>
              <button
                className={`stub-lang-btn ${!isHindi ? "active" : ""}`}
                onClick={() => setLanguage("en")}
              >
                EN
              </button>
            </div>
          </div>
        </div>


        {/* ── Notifications ── */}
        <div className="stub-settings-section">
          <div className="stub-settings-section-title">
            {isHindi ? "सूचनाएं / Notifications" : "Notifications"}
          </div>

          {[
            {
              icon: Bell,
              titleHi: "मौसम अलर्ट",
              titleEn: "Weather Alerts",
              descHi: "बारिश, ओले, लू की जानकारी",
              descEn: "Rain, hail, and heatwave notifications",
            },
            {
              icon: Bell,
              titleHi: "फसल रिमाइंडर",
              titleEn: "Crop Reminders",
              descHi: "सिंचाई, खाद और कटाई की याद",
              descEn: "Irrigation, fertilizer, and harvest reminders",
            },
            {
              icon: Bell,
              titleHi: "सरकारी योजना अपडेट",
              titleEn: "Govt. Scheme Updates",
              descHi: "नई योजनाएं और किश्त की जानकारी",
              descEn: "New schemes and instalment notifications",
            },
          ].map((item) => (
            <div key={item.titleEn} className="stub-settings-row">
              <div className="stub-settings-row-label">
                <strong>{isHindi ? item.titleHi : item.titleEn}</strong>
                <span>{isHindi ? item.descHi : item.descEn}</span>
              </div>
              {/* Faux toggle */}
              <div
                style={{
                  width: 44,
                  height: 24,
                  borderRadius: "var(--radius-full)",
                  background: "var(--color-neutral-300)",
                  position: "relative",
                  cursor: "not-allowed",
                  flexShrink: 0,
                  opacity: 0.6,
                }}
                title={isHindi ? "जल्द उपलब्ध" : "Coming soon"}
              >
                <div
                  style={{
                    position: "absolute",
                    top: 3,
                    left: 3,
                    width: 18,
                    height: 18,
                    borderRadius: "var(--radius-full)",
                    background: "#fff",
                    boxShadow: "var(--shadow-xs)",
                  }}
                />
              </div>
            </div>
          ))}
        </div>


        {/* ── Appearance ── */}
        <div className="stub-settings-section">
          <div className="stub-settings-section-title">
            {isHindi ? "दिखावट / Appearance" : "Appearance"}
          </div>
          <div className="stub-settings-row">
            <div className="stub-settings-row-label">
              <strong>{isHindi ? "डार्क मोड" : "Dark Mode"}</strong>
              <span>{isHindi ? "जल्द उपलब्ध होगा" : "Coming soon"}</span>
            </div>
            <Moon size={20} style={{ color: "var(--text-disabled)" }} />
          </div>
        </div>


        {/* ── Account / About ── */}
        <div className="stub-settings-section">
          <div className="stub-settings-section-title">
            {isHindi ? "खाता / Account" : "Account"}
          </div>
          {[
            {
              icon: Shield,
              titleHi: "गोपनीयता नीति",
              titleEn: "Privacy Policy",
            },
            {
              icon: Info,
              titleHi: "ऐप के बारे में",
              titleEn: "About App",
            },
          ].map((item) => (
            <div key={item.titleEn} className="stub-settings-row" style={{ cursor: "not-allowed", opacity: 0.65 }}>
              <div style={{ display: "flex", alignItems: "center", gap: "var(--space-3)" }}>
                <item.icon size={18} style={{ color: "var(--text-muted)", flexShrink: 0 }} />
                <span style={{ fontWeight: "var(--font-medium)", fontSize: "var(--text-base)" }}>
                  {isHindi ? item.titleHi : item.titleEn}
                </span>
              </div>
              <ChevronRight size={16} style={{ color: "var(--text-muted)" }} />
            </div>
          ))}
        </div>


        {/* App version */}
        <p
          style={{
            textAlign: "center",
            fontSize: "var(--text-xs)",
            color: "var(--text-muted)",
            marginTop: "var(--space-4)",
          }}
        >
          🌾 {isHindi ? "किसान सहायक" : "Kisan Sahayak"} — v1.0.0 Beta
        </p>

      </div>
    </AppLayout>
  );
}

export default Settings;
