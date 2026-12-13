import { useNavigate, Link } from "react-router-dom";
import { translateDbValue } from "../../utils/dbTranslator";
import {
  MapPin,
  Sprout,
  Droplets,
  FlaskConical,
  Scan,
  Bug,
  CloudSun,
  ReceiptText,
  ScrollText,
  MessageCircle,
  AlertCircle,
  RefreshCw,
  ChevronRight,
  Thermometer,
  Wind,
  Tractor,
} from "lucide-react";

import {
  getAuthSession,
  clearAuthSession,
} from "../../services/storage/authStorage";

import AppLayout from "../../components/layout/AppLayout";

import useNetworkStatus from "../../hooks/useNetworkStatus";
import useDashboardData from "../../hooks/useDashboardData";
import { useLanguage } from "../../context/LanguageContext";

import {
  getWaterRequirementLabel,
  getMonthLabel,
  getRecommendationMessage,
  getRecommendationReasonLabel,
} from "../../utils/dashboardHelpers";

import "./Dashboard.css";


/* =====================================================
   SERVICES LIST
===================================================== */

const SERVICES = [
  { to: "/crop-advice",         icon: "🌱", labelHi: "फसल सलाह",       labelEn: "Crop Advice" },
  { to: "/fertilizer",          icon: "🧪", labelHi: "खाद",             labelEn: "Fertilizer" },
  { to: "/irrigation",          icon: "💧", labelHi: "सिंचाई",          labelEn: "Irrigation" },
  { to: "/disease-detection",   icon: "🔍", labelHi: "रोग पहचान",      labelEn: "Disease Detect" },
  { to: "/pest-management",     icon: "🐛", labelHi: "कीट",             labelEn: "Pest Mgmt" },
  { to: "/weather",             icon: "🌤️", labelHi: "मौसम",           labelEn: "Weather" },
  { to: "/farming-expenses",    icon: "💰", labelHi: "खर्च",            labelEn: "Expenses" },
  { to: "/government-schemes",  icon: "📋", labelHi: "सरकारी योजनाएं", labelEn: "Gov. Schemes" },
];


/* =====================================================
   WEATHER CARD SUBCOMPONENT
===================================================== */

function DashWeatherCard({ weather, loading, error, farm, isHindi }) {

  if (loading) {
    return (
      <div className="dash-weather-loading skeleton">
        <div style={{ height: 140 }} />
      </div>
    );
  }

  if (!farm?.location?.latitude && !weather) {
    return (
      <div className="dash-weather-offline">
        📍
        <span>
          {isHindi
            ? "मौसम के लिए खेत की लोकेशन जोड़ें।"
            : "Add farm location to see weather."}
        </span>
      </div>
    );
  }

  if (error && !weather) {
    return (
      <div className="dash-weather-error">
        {isHindi
          ? "मौसम जानकारी उपलब्ध नहीं।"
          : "Weather information unavailable."}
      </div>
    );
  }

  if (!weather) return null;

 const current = weather?.weather || weather?.data?.current || weather?.current;
  const temp = current?.temperature ?? current?.temp;
  const humidity = current?.humidity;
  const wind = current?.windSpeed ?? current?.wind_speed;
  const desc = isHindi
    ? (current?.descriptionHi || current?.description || current?.condition)
    : (current?.description ?? current?.condition);
    
  const location = farm?.location
    ? [farm.location.village, farm.location.district, farm.location.state]
        .filter(Boolean).join(", ")
    : (isHindi ? "आपका खेत" : "Your Farm");

  return (
    <div className="dash-weather-card">
      <div className="dash-weather-location">
        <MapPin size={13} />
        {location}
      </div>

      <div className="dash-weather-main">
        <div className="dash-weather-temp">
          {temp != null ? `${Math.round(temp)}°` : "—"}
        </div>
        <div>
          <div className="dash-weather-desc">
            {desc || (isHindi ? "मौसम" : "Weather")}
          </div>
          <div className="dash-weather-sub">
            {isHindi ? "आज का मौसम" : "Current conditions"}
          </div>
        </div>
      </div>

      <div className="dash-weather-metrics">
        {humidity != null && (
          <div className="dash-weather-metric">
            <span className="dash-weather-metric-label">
              <Droplets size={12} style={{ display: "inline", marginRight: 2 }} />
              {isHindi ? "नमी" : "Humidity"}
            </span>
            <span className="dash-weather-metric-value">{humidity}%</span>
          </div>
        )}
        {wind != null && (
          <div className="dash-weather-metric">
            <span className="dash-weather-metric-label">
              <Wind size={12} style={{ display: "inline", marginRight: 2 }} />
              {isHindi ? "हवा" : "Wind"}
            </span>
            <span className="dash-weather-metric-value">{wind} km/h</span>
          </div>
        )}
        {temp != null && (
          <div className="dash-weather-metric">
            <span className="dash-weather-metric-label">
              <Thermometer size={12} style={{ display: "inline", marginRight: 2 }} />
              {isHindi ? "तापमान" : "Temp"}
            </span>
            <span className="dash-weather-metric-value">{Math.round(temp)}°C</span>
          </div>
        )}
      </div>
    </div>
  );
}


/* =====================================================
   FARMS SUBCOMPONENT
===================================================== */

function DashFarms({ farms, farmCrops, selectedFarm, setSelectedFarm, isHindi }) {

  if (!farms || farms.length === 0) {
    return (
      <div className="dash-farms-empty">
        <div className="dash-farms-empty-icon">🚜</div>
        <h3>
          {isHindi ? "कोई खेत नहीं जोड़ा" : "No farms added yet"}
        </h3>
        <p>
          {isHindi
            ? "प्रोफ़ाइल में जाकर अपना खेत जोड़ें।"
            : "Go to your profile to add your first farm."}
        </p>
        <Link to="/profile" className="dash-farms-add-btn" style={{ display: "inline-block" }}>
          {isHindi ? "+ खेत जोड़ें" : "+ Add Farm"}
        </Link>
      </div>
    );
  }

  return (
    <div className="dash-farms-grid">
      {farms.map((farm) => {
        const isSelected = selectedFarm?._id === farm._id;
        const crops = farmCrops?.[farm._id] || [];

        const locationStr = [farm.location?.village, farm.location?.district]
          .filter(Boolean).join(", ");

        return (
          <button
            key={farm._id}
            className={`dash-farm-card ${isSelected ? "selected" : ""}`}
            onClick={() => setSelectedFarm(farm)}
            type="button"
          >
            <div className="dash-farm-card-header">
              <div className="dash-farm-icon">🌾</div>
              {isSelected && (
                <span style={{
                  fontSize: "var(--text-xs)",
                  fontWeight: "var(--font-semibold)",
                  color: "var(--brand-primary)",
                  background: "var(--brand-light)",
                  padding: "3px 8px",
                  borderRadius: "var(--radius-full)",
                }}>
                  {isHindi ? "चुना गया" : "Selected"}
                </span>
              )}
            </div>

            <div className="dash-farm-name">{farm.farmName}</div>

            {locationStr && (
              <div className="dash-farm-location">
                <MapPin size={12} style={{ display: "inline", marginRight: 3 }} />
                {locationStr}
              </div>
            )}

            <div className="dash-farm-meta">
              {farm.area?.value && (
                <span className="dash-farm-tag">
                  📐 {farm.area.value} {farm.area.unit}
                </span>
              )}
              {farm.soilType && (
  <span className="dash-farm-tag">
    🌍 {translateDbValue(farm.soilType, isHindi ? "hi" : "en")}
  </span>
)}
{farm.waterSource && (
  <span className="dash-farm-tag">
    💧 {translateDbValue(farm.waterSource, isHindi ? "hi" : "en")}
  </span>
)}
              {crops.length > 0 && (
                <span className="dash-farm-tag">
                  🌱 {crops.length} {isHindi ? "फसल" : "crops"}
                </span>
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
}


/* =====================================================
   CROP RECOMMENDATIONS SUBCOMPONENT
===================================================== */

function DashCropRecs({
  recommendations,
  loading,
  error,
  isHindi,
  getRecommendationMessage,
  getRecommendationReasonLabel,
}) {
  if (loading) {
    return (
      <div className="dash-rec-grid">
        {[1, 2, 3].map((i) => (
          <div key={i} className="dash-rec-loading skeleton" />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="dash-rec-empty">
        {isHindi ? "सिफ़ारिश उपलब्ध नहीं।" : "Recommendations unavailable."}
      </div>
    );
  }

  if (!recommendations || recommendations.length === 0) {
    return (
      <div className="dash-rec-empty">
        {isHindi
          ? "खेत और मिट्टी की जानकारी जोड़ने पर फसल सुझाव मिलेंगे।"
          : "Add farm and soil information to get crop recommendations."}
      </div>
    );
  }

  return (
    <div className="dash-rec-grid">
      {recommendations.slice(0, 6).map((rec, i) => {
        const crop = rec?.crop || rec;
        const name =
          (isHindi && crop?.localNames?.[0]) ||
          crop?.name ||
          (isHindi ? "अज्ञात फसल" : "Unknown Crop");
        const category = crop?.category;

        const firstReason = rec?.reasons?.[0];
        const reasonText = firstReason
          ? isHindi && getRecommendationReasonLabel
            ? getRecommendationReasonLabel(firstReason, "hi")
            : firstReason.message
          : getRecommendationMessage
            ? getRecommendationMessage(rec?.score, isHindi ? "hi" : "en")
            : "";

        return (
          <div key={crop?._id || i} className="dash-rec-card">
            <div className="dash-rec-card-header">
              <div className="dash-rec-icon">🌱</div>
              <div>
                <div className="dash-rec-name">{name}</div>
                {category && (
                  <div className="dash-rec-category">
                    {category}
                    {rec?.score != null ? ` • ${rec.score}` : ""}
                  </div>
                )}
              </div>
            </div>
            {reasonText && (
              <div className="dash-rec-reason">{reasonText}</div>
            )}
          </div>
        );
      })}
    </div>
  );
}

/* =====================================================
   DASHBOARD — MAIN COMPONENT
===================================================== */

function Dashboard() {
  const navigate = useNavigate();
  const { t, language } = useLanguage();
  const { isOffline } = useNetworkStatus();

  const authSession = getAuthSession();
  const farmerId = authSession?.user?.id;
  const farmerName = authSession?.user?.name;
  const isHindi = language === "hi";

  // ============ DATA HOOK (unchanged logic) ============
  const {
    dashboard,
    loading,
    error,
    farmCrops,
    selectedFarm,
    setSelectedFarm,
    weather,
    weatherLoading,
    weatherError,
    cropRecommendations,
    recommendationLoading,
    recommendationError,
    fertilizerRecommendations,
    fertilizerLoading,
    fertilizerError,
    irrigationRecommendations,
    irrigationLoading,
    irrigationError,
  } = useDashboardData({ farmerId, language });


  // ============ GUARD — no auth ============
  if (!farmerId) {
    navigate("/login");
    return null;
  }


  // ============ LOADING STATE ============
  if (loading) {
    return (
      <AppLayout pageTitle={isHindi ? "डैशबोर्ड" : "Dashboard"}>
        <div className="dashboard-body">
          <div className="dashboard-loading">
            <div className="dashboard-loading-spinner" />
            <p className="dashboard-loading-text">
              {isHindi ? "डेटा लोड हो रहा है..." : "Loading your dashboard..."}
            </p>
            <p className="dashboard-loading-sub">
              {isHindi ? "कृपया प्रतीक्षा करें" : "Please wait a moment"}
            </p>
          </div>
        </div>
      </AppLayout>
    );
  }


  // ============ ERROR STATE ============
  if (error && !dashboard) {
    return (
      <AppLayout pageTitle={isHindi ? "डैशबोर्ड" : "Dashboard"}>
        <div className="dashboard-body">
          <div className="dashboard-error">
            <div className="dashboard-error-icon">⚠️</div>
            <h2>{isHindi ? "डेटा उपलब्ध नहीं" : "Data unavailable"}</h2>
            <p>
              {isHindi
                ? "इंटरनेट कनेक्शन जाँचें और दोबारा कोशिश करें।"
                : "Check your internet connection and try again."}
            </p>
            <button
              className="dashboard-retry-btn"
              onClick={() => window.location.reload()}
            >
              <RefreshCw size={15} style={{ display: "inline", marginRight: 6 }} />
              {isHindi ? "दोबारा कोशिश करें" : "Try again"}
            </button>
          </div>
        </div>
      </AppLayout>
    );
  }

  const farms = dashboard?.farms || [];
  const farmer = dashboard?.farmer;

  // Stats
  const activeFarmsCount = farms.length;
  const activeCropsCount = Object.values(farmCrops || {})
    .flat().filter((fc) => fc?.status === "growing").length;
  const recsCount = (cropRecommendations || []).length;
  const schemesCount = dashboard?.eligibleSchemes?.length || 0;

  // Greeting
  const hour = new Date().getHours();
  const greeting = isHindi
    ? hour < 12 ? "सुप्रभात" : hour < 17 ? "नमस्ते" : "शुभ संध्या"
    : hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  const displayName = farmer?.name || farmerName || (isHindi ? "किसान" : "Farmer");


  // ============ MAIN RENDER ============
  return (
    <AppLayout pageTitle={isHindi ? "डैशबोर्ड" : "Dashboard"}>
      <div className="dashboard-body">

        {/* =========================================
            GREETING
        ========================================= */}
        <div className="dashboard-greeting">
          <div className="dashboard-greeting-left">
            <h1>{greeting}, {displayName} 👋</h1>
            <p>
              {isHindi
                ? "आपके खेत का आज का अपडेट नीचे देखें।"
                : "Here's your farm update for today."}
            </p>
          </div>

          {isOffline && (
            <div className="dashboard-offline-chip" role="status" aria-live="polite">
              <span className="dash-offline-dot" />
              {isHindi ? "ऑफलाइन — सेव डेटा दिख रहा है" : "Offline — showing saved data"}
            </div>
          )}
        </div>


        {/* =========================================
            QUICK STATS
        ========================================= */}
        <div className="dashboard-stats">
          <div className="stat-card stat-card-primary">
            <div className="stat-card-icon stat-icon-primary">🌾</div>
            <div className="stat-value">{activeFarmsCount}</div>
            <div className="stat-label">{isHindi ? "खेत" : "Farms"}</div>
          </div>

          <div className="stat-card stat-card-success">
            <div className="stat-card-icon stat-icon-success">🌱</div>
            <div className="stat-value">{activeCropsCount}</div>
            <div className="stat-label">{isHindi ? "उगती फसलें" : "Growing Crops"}</div>
          </div>

          <div className="stat-card stat-card-warning">
            <div className="stat-card-icon stat-icon-warning">📊</div>
            <div className="stat-value">{recsCount}</div>
            <div className="stat-label">{isHindi ? "सुझाव" : "Recommendations"}</div>
          </div>

          <div className="stat-card stat-card-info">
            <div className="stat-card-icon stat-icon-info">📋</div>
            <div className="stat-value">{schemesCount}</div>
            <div className="stat-label">{isHindi ? "योजनाएं" : "Schemes"}</div>
          </div>
        </div>


        {/* =========================================
            WEATHER
        ========================================= */}
        <div>
          <div className="dash-section-header">
            <h2 className="dash-section-title">
              <span className="dash-section-title-icon">🌤️</span>
              {isHindi ? "मौसम" : "Weather"}
            </h2>
            <Link to="/weather" className="dash-section-link">
              {isHindi ? "विस्तार से देखें" : "Full forecast"}
              <ChevronRight size={14} />
            </Link>
          </div>
          <DashWeatherCard
            weather={weather}
            loading={weatherLoading}
            error={weatherError}
            farm={selectedFarm}
            isHindi={isHindi}
          />
        </div>


        {/* =========================================
            FARMS
        ========================================= */}
        <div>
          <div className="dash-section-header">
            <h2 className="dash-section-title">
              <span className="dash-section-title-icon">🚜</span>
              {isHindi ? "मेरे खेत" : "My Farms"}
            </h2>
            <Link to="/profile" className="dash-section-link">
              {isHindi ? "प्रबंधन" : "Manage"}
              <ChevronRight size={14} />
            </Link>
          </div>
          <DashFarms
            farms={farms}
            farmCrops={farmCrops}
            selectedFarm={selectedFarm}
            setSelectedFarm={setSelectedFarm}
            isHindi={isHindi}
          />
        </div>


        {/* =========================================
            CROP RECOMMENDATIONS
        ========================================= */}
        <div>
          <div className="dash-section-header">
            <h2 className="dash-section-title">
              <span className="dash-section-title-icon">🌱</span>
              {isHindi ? "फसल सुझाव" : "Crop Recommendations"}
            </h2>
            <Link to="/crop-advice" className="dash-section-link">
              {isHindi ? "सभी देखें" : "See all"}
              <ChevronRight size={14} />
            </Link>
          </div>
          <DashCropRecs
            recommendations={cropRecommendations}
            loading={recommendationLoading}
            error={recommendationError}
            isHindi={isHindi}
            getRecommendationMessage={getRecommendationMessage}
            getRecommendationReasonLabel={getRecommendationReasonLabel}
          />
        </div>


        {/* =========================================
            QUICK SERVICES
        ========================================= */}
        <div>
          <div className="dash-section-header">
            <h2 className="dash-section-title">
              <span className="dash-section-title-icon">⚙️</span>
              {isHindi ? "त्वरित सेवाएं" : "Quick Services"}
            </h2>
          </div>
          <div className="dash-services-grid">
            {SERVICES.map((svc) => (
              <Link
                key={svc.to}
                to={svc.to}
                className="dash-service-card"
              >
                <div className="dash-service-icon">{svc.icon}</div>
                <div className="dash-service-name">
                  {isHindi ? svc.labelHi : svc.labelEn}
                </div>
              </Link>
            ))}
          </div>
        </div>


        {/* =========================================
            AI ASSISTANT CARD
        ========================================= */}
        <div className="dash-assistant-card">
          <div className="dash-assistant-badge">
            ✨ {isHindi ? "AI सहायक" : "AI Powered"}
          </div>
          <h2 className="dash-assistant-title">
            {isHindi
              ? "किसान सहायक AI से बात करें"
              : "Talk to your AI Farming Assistant"}
          </h2>
          <p className="dash-assistant-subtitle">
            {isHindi
              ? "फसल, खाद, सिंचाई, रोग — कोई भी सवाल पूछें। हिंदी में जवाब पाएं।"
              : "Ask anything about crops, fertilizer, irrigation, or disease. Get personalized answers."}
          </p>
          <Link to="/chatbot" className="dash-assistant-btn">
            {isHindi ? "अभी पूछें" : "Ask now"}
            <ChevronRight size={16} />
          </Link>
        </div>

      </div>
    </AppLayout>
  );
}


export default Dashboard;