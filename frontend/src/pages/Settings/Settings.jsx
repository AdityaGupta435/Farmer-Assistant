import { useState, useEffect } from "react";
import {
  Moon,
  Sun,
  Lock,
  Shield,
  Info,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
} from "lucide-react";

import AppLayout from "../../components/layout/AppLayout";
import { useLanguage } from "../../context/LanguageContext";
import { getAuthSession } from "../../services/storage/authStorage";
import "../stub-page.css";

const NOTIF_STORAGE_KEY = "kisan_notification_prefs";
const THEME_STORAGE_KEY = "kisan_theme";

function Settings() {
  const { language, setLanguage } = useLanguage();
  const isHindi = language === "hi";

  // ── Theme State ──
  const [theme, setTheme] = useState(
    () => localStorage.getItem(THEME_STORAGE_KEY) || "light",
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  // ── Notification Preferences ──
  const [notifs, setNotifs] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(NOTIF_STORAGE_KEY));
      return saved || { weather: true, crop: true, schemes: true };
    } catch {
      return { weather: true, crop: true, schemes: true };
    }
  });

  const toggleNotif = (key) => {
    setNotifs((prev) => {
      const updated = { ...prev, [key]: !prev[key] };
      localStorage.setItem(NOTIF_STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  };

  // ── Change Password State ──
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [pwdLoading, setPwdLoading] = useState(false);
  const [pwdError, setPwdError] = useState("");
  const [pwdSuccess, setPwdSuccess] = useState("");
  const [showPwd, setShowPwd] = useState({
    current: false,
    next: false,
    confirm: false,
  });

  // ── Info Accordion ──
  const [openInfo, setOpenInfo] = useState("");

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setPwdError("");
    setPwdSuccess("");

    if (!currentPassword || !newPassword || !confirmPassword) {
      setPwdError(
        isHindi ? "सभी फ़ील्ड भरना आवश्यक है।" : "All fields are required.",
      );
      return;
    }

    if (newPassword.length < 6) {
      setPwdError(
        isHindi
          ? "नया पासवर्ड कम से कम 6 अक्षरों का होना चाहिए।"
          : "New password must be at least 6 characters.",
      );
      return;
    }

    if (newPassword !== confirmPassword) {
      setPwdError(
        isHindi
          ? "नया पासवर्ड और पुष्टि पासवर्ड मेल नहीं खाते।"
          : "New passwords do not match.",
      );
      return;
    }

    try {
      setPwdLoading(true);
      const session = getAuthSession();
      const token = session?.token;

      const BASE_URL = import.meta.env.DEV ? "http://localhost:5000" : "";

      const res = await fetch(`${BASE_URL}/api/auth/change-password`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ currentPassword, newPassword }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to update password");
      }

      setPwdSuccess(
        isHindi
          ? "पासवर्ड सफलतापूर्वक बदल दिया गया।"
          : "Password updated successfully.",
      );
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      setPwdError(
        err.message ||
          (isHindi
            ? "पासवर्ड बदलने में त्रुटि हुई।"
            : "Failed to change password."),
      );
    } finally {
      setPwdLoading(false);
    }
  };

  const pageTitle = isHindi ? "सेटिंग" : "Settings";

  return (
    <AppLayout pageTitle={pageTitle}>
      <div className="stub-page-wrapper">
        <div className="stub-page-header">
          <h2>{isHindi ? "सेटिंग" : "Settings"}</h2>
          <p>
            {isHindi
              ? "ऐप की भाषा, थीम, अलर्ट और सुरक्षा प्राथमिकताएं बदलें"
              : "Change app language, theme, alerts, and security preferences"}
          </p>
        </div>

        {/* ── Language ── */}
        <div className="stub-settings-section">
          <div className="stub-settings-section-title">
            {isHindi ? "भाषा" : "Language"}
          </div>
          <div className="stub-settings-row">
            <div className="stub-settings-row-label">
              <strong>{isHindi ? "ऐप की भाषा" : "App Language"}</strong>
              <span>
                {isHindi
                  ? "हिंदी या अंग्रेजी चुनें"
                  : "Choose Hindi or English"}
              </span>
            </div>
            <div className="stub-lang-toggle">
              <button
                type="button"
                className={`stub-lang-btn ${isHindi ? "active" : ""}`}
                onClick={() => setLanguage("hi")}
              >
                हि
              </button>
              <button
                type="button"
                className={`stub-lang-btn ${!isHindi ? "active" : ""}`}
                onClick={() => setLanguage("en")}
              >
                EN
              </button>
            </div>
          </div>
        </div>

        {/* ── Appearance (Dark / Light Mode) ── */}
        <div className="stub-settings-section">
          <div className="stub-settings-section-title">
            {isHindi ? "दिखावट" : "Appearance"}
          </div>
          <div className="stub-settings-row">
            <div className="stub-settings-row-label">
              <strong>{isHindi ? "डार्क मोड" : "Dark Mode"}</strong>
              <span>
                {theme === "dark"
                  ? isHindi
                    ? "डार्क थीम चालू है"
                    : "Dark theme is active"
                  : isHindi
                    ? "लाइट थीम चालू है"
                    : "Light theme is active"}
              </span>
            </div>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle dark mode"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "8px 14px",
                borderRadius: "var(--radius-full)",
                background:
                  theme === "dark"
                    ? "var(--brand-primary)"
                    : "var(--bg-surface-alt)",
                color: theme === "dark" ? "#fff" : "var(--text-primary)",
                border: "1px solid var(--border-default)",
                fontWeight: 600,
                fontSize: "var(--text-sm)",
              }}
            >
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
              {theme === "dark"
                ? isHindi
                  ? "लाइट"
                  : "Light"
                : isHindi
                  ? "डार्क"
                  : "Dark"}
            </button>
          </div>
        </div>

        {/* ── Security / Change Password ── */}
        <div className="stub-settings-section">
          <div className="stub-settings-section-title">
            {isHindi ? "सुरक्षा" : "Security"}
          </div>

          <div
            className="stub-settings-row"
            onClick={() => setShowPasswordForm((prev) => !prev)}
            style={{ cursor: "pointer" }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "var(--space-3)",
              }}
            >
              <Lock
                size={18}
                style={{ color: "var(--brand-primary)", flexShrink: 0 }}
              />
              <div className="stub-settings-row-label">
                <strong>{isHindi ? "पासवर्ड बदलें" : "Change Password"}</strong>
                <span>
                  {isHindi
                    ? "अपने खाते का पासवर्ड अपडेट करें"
                    : "Update your account password"}
                </span>
              </div>
            </div>
            {showPasswordForm ? (
              <ChevronUp size={18} />
            ) : (
              <ChevronDown size={18} />
            )}
          </div>

          {showPasswordForm && (
            <form
              onSubmit={handlePasswordChange}
              style={{
                padding: "var(--space-4)",
                borderTop: "1px solid var(--border-subtle)",
                display: "flex",
                flexDirection: "column",
                gap: "var(--space-3)",
              }}
            >
              {pwdError && <div className="form-error">{pwdError}</div>}
              {pwdSuccess && <div className="form-success">{pwdSuccess}</div>}

              {[
                {
                  key: "current",
                  label: isHindi ? "वर्तमान पासवर्ड" : "Current Password",
                  value: currentPassword,
                  setter: setCurrentPassword,
                },
                {
                  key: "next",
                  label: isHindi ? "नया पासवर्ड" : "New Password",
                  value: newPassword,
                  setter: setNewPassword,
                },
                {
                  key: "confirm",
                  label: isHindi
                    ? "नए पासवर्ड की पुष्टि करें"
                    : "Confirm New Password",
                  value: confirmPassword,
                  setter: setConfirmPassword,
                },
              ].map((field) => (
                <div key={field.key}>
                  <label className="form-label">{field.label}</label>
                  <div style={{ position: "relative" }}>
                    <input
                      type={showPwd[field.key] ? "text" : "password"}
                      className="form-input"
                      style={{ paddingRight: "42px" }}
                      value={field.value}
                      onChange={(e) => field.setter(e.target.value)}
                      placeholder="••••••••"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setShowPwd((prev) => ({
                          ...prev,
                          [field.key]: !prev[field.key],
                        }))
                      }
                      aria-label="Toggle password visibility"
                      style={{
                        position: "absolute",
                        right: "12px",
                        top: "50%",
                        transform: "translateY(-50%)",
                        color: "var(--text-muted)",
                        display: "flex",
                        alignItems: "center",
                      }}
                    >
                      {showPwd[field.key] ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>
                  </div>
                </div>
              ))}

              <button
                type="submit"
                className="btn btn-primary"
                disabled={pwdLoading}
              >
                {pwdLoading
                  ? isHindi
                    ? "अपडेट हो रहा है..."
                    : "Updating..."
                  : isHindi
                    ? "पासवर्ड अपडेट करें"
                    : "Update Password"}
              </button>
            </form>
          )}
        </div>

        {/* ── Notifications ── */}
        <div className="stub-settings-section">
          <div className="stub-settings-section-title">
            {isHindi ? "सूचनाएं" : "Notifications"}
          </div>

          {[
            {
              key: "weather",
              titleHi: "मौसम अलर्ट",
              titleEn: "Weather Alerts",
              descHi: "बारिश, ओले, लू की जानकारी",
              descEn: "Rain, hail, and heatwave notifications",
            },
            {
              key: "crop",
              titleHi: "फसल रिमाइंडर",
              titleEn: "Crop Reminders",
              descHi: "सिंचाई, खाद और कटाई की याद",
              descEn: "Irrigation, fertilizer, and harvest reminders",
            },
            {
              key: "schemes",
              titleHi: "सरकारी योजना अपडेट",
              titleEn: "Govt. Scheme Updates",
              descHi: "नई योजनाएं और किश्त की जानकारी",
              descEn: "New schemes and instalment notifications",
            },
          ].map((item) => {
            const active = Boolean(notifs[item.key]);
            return (
              <div key={item.key} className="stub-settings-row">
                <div className="stub-settings-row-label">
                  <strong>{isHindi ? item.titleHi : item.titleEn}</strong>
                  <span>{isHindi ? item.descHi : item.descEn}</span>
                </div>
                <button
                  type="button"
                  onClick={() => toggleNotif(item.key)}
                  aria-pressed={active}
                  style={{
                    width: 44,
                    height: 24,
                    borderRadius: "var(--radius-full)",
                    background: active
                      ? "var(--brand-primary)"
                      : "var(--color-neutral-300)",
                    position: "relative",
                    flexShrink: 0,
                    transition: "background 0.2s ease",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      top: 3,
                      left: active ? 23 : 3,
                      width: 18,
                      height: 18,
                      borderRadius: "var(--radius-full)",
                      background: "#fff",
                      boxShadow: "var(--shadow-xs)",
                      transition: "left 0.2s ease",
                    }}
                  />
                </button>
              </div>
            );
          })}
        </div>

        {/* ── About & Privacy ── */}
        <div className="stub-settings-section">
          <div className="stub-settings-section-title">
            {isHindi ? "जानकारी" : "About"}
          </div>

          <div
            className="stub-settings-row"
            style={{ cursor: "pointer" }}
            onClick={() => setOpenInfo(openInfo === "privacy" ? "" : "privacy")}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "var(--space-3)",
              }}
            >
              <Shield
                size={18}
                style={{ color: "var(--text-muted)", flexShrink: 0 }}
              />
              <span
                style={{
                  fontWeight: "var(--font-medium)",
                  fontSize: "var(--text-base)",
                }}
              >
                {isHindi ? "गोपनीयता नीति" : "Privacy Policy"}
              </span>
            </div>
            {openInfo === "privacy" ? (
              <ChevronUp size={16} />
            ) : (
              <ChevronDown size={16} />
            )}
          </div>
          {openInfo === "privacy" && (
            <div
              style={{
                padding: "0 var(--space-4) var(--space-4)",
                fontSize: "var(--text-sm)",
                color: "var(--text-muted)",
              }}
            >
              {isHindi
                ? "आपका खेत और फसल डेटा सुरक्षित रूप से सेव किया जाता है और केवल आपको व्यक्तिगत कृषि सलाह देने के लिए उपयोग होता है।"
                : "Your farm and crop data is stored securely and used only to provide personalized farming advisories."}
            </div>
          )}

          <div
            className="stub-settings-row"
            style={{ cursor: "pointer" }}
            onClick={() => setOpenInfo(openInfo === "about" ? "" : "about")}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "var(--space-3)",
              }}
            >
              <Info
                size={18}
                style={{ color: "var(--text-muted)", flexShrink: 0 }}
              />
              <span
                style={{
                  fontWeight: "var(--font-medium)",
                  fontSize: "var(--text-base)",
                }}
              >
                {isHindi ? "ऐप के बारे में" : "About App"}
              </span>
            </div>
            {openInfo === "about" ? (
              <ChevronUp size={16} />
            ) : (
              <ChevronDown size={16} />
            )}
          </div>
          {openInfo === "about" && (
            <div
              style={{
                padding: "0 var(--space-4) var(--space-4)",
                fontSize: "var(--text-sm)",
                color: "var(--text-muted)",
              }}
            >
              {isHindi
                ? "किसान सहायक एक ऑफलाइन-सपोर्टेड AI कृषि सहायक है जो फसल सुझाव, रोग पहचान, मौसम और खर्च प्रबंधन में मदद करता है।"
                : "Kisan Sahayak is an offline-first AI farming assistant for crop advice, disease detection, live weather, and expense tracking."}
            </div>
          )}
        </div>

        <p
          style={{
            textAlign: "center",
            fontSize: "var(--text-xs)",
            color: "var(--text-muted)",
            marginTop: "var(--space-4)",
          }}
        >
          🌾 {isHindi ? "किसान सहायक" : "Kisan Sahayak"} — v1.0.0
        </p>
      </div>
    </AppLayout>
  );
}

export default Settings;
