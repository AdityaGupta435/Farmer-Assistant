import { useNavigate } from "react-router-dom";

import "./DashboardHeader.css";

const DashboardHeader = ({
  farmer,
  language,
  setLanguage,
  offlineMode,
  t,
  onLogout,
}) => {
  const navigate = useNavigate();

  const isHindi = language === "hi";

  return (
    <header className="dashboard-header">
      {/* Farmer Information */}

      <div className="dashboard-header-user">
        <div className="dashboard-user-avatar">
          👨‍🌾
        </div>

        <div>
          <p className="welcome-text">
            {t("greetingWithFarmer")} 👋
          </p>

          <h1>
            {farmer?.name || (isHindi ? "किसान" : "Farmer")}
          </h1>

          <p className="header-subtitle">
            {t("appTagline")}
          </p>
        </div>
      </div>

      {/* Header Actions */}

      <div className="dashboard-header-actions">
        {/* Connection */}

        <div
          className={`connection-status ${
            offlineMode
              ? "connection-offline"
              : "connection-online"
          }`}
          title={
            offlineMode
              ? isHindi
                ? "ऑफलाइन मोड"
                : "Offline mode"
              : isHindi
                ? "ऑनलाइन मोड"
                : "Online mode"
          }
        >
          <span className="connection-dot">
            {offlineMode ? "📴" : "🟢"}
          </span>

          <span>
            {offlineMode
              ? t("offlineMode")
              : t("onlineMode")}
          </span>
        </div>

        {/* Language */}

        <label className="language-box">
          <span
            className="language-icon"
            aria-hidden="true"
          >
            🌐
          </span>

          <select
            value={language}
            onChange={(event) =>
              setLanguage(event.target.value)
            }
            aria-label={
              isHindi
                ? "भाषा चुनें"
                : "Select language"
            }
          >
            <option value="hi">
              हिंदी
            </option>

            <option value="en">
              English
            </option>
          </select>
        </label>

        {/* Profile */}

        <button
          type="button"
          className="dashboard-profile-button"
          onClick={() =>
            navigate("/profile")
          }
        >
          <span aria-hidden="true">
            👤
          </span>

          <span>
            {isHindi
              ? "प्रोफाइल"
              : "Profile"}
          </span>
        </button>

        {/* Logout */}

        <button
          type="button"
          className="dashboard-logout-button"
          onClick={onLogout}
        >
          <span aria-hidden="true">
            ↪
          </span>

          <span>
            {isHindi
              ? "लॉगआउट"
              : "Logout"}
          </span>
        </button>
      </div>
    </header>
  );
};

export default DashboardHeader;