import {
  getAuthSession,
  clearAuthSession,
} from "../../services/storage/authStorage";

import DashboardHeader from "../../components/dashboard/DashboardHeader";
import WeatherCard from "../../components/dashboard/WeatherCard";
import FarmingAdvice from "../../components/dashboard/FarmingAdvice";
import FarmSummary from "../../components/dashboard/FarmSummary";
import FarmList from "../../components/dashboard/FarmList";
import CropRecommendation from "../../components/dashboard/CropRecommendation";
import Services from "../../components/dashboard/Services";
import AssistantCard from "../../components/dashboard/AssistantCard";
import FertilizerAdvice from "../../components/dashboard/FertilizerAdvice";
import IrrigationAdvice from "../../components/dashboard/IrrigationAdvice";

import useNetworkStatus from "../../hooks/useNetworkStatus";

import {
  getWaterRequirementLabel,
  getMonthLabel,
  getRecommendationMessage,
  getRecommendationReasonLabel,
} from "../../utils/dashboardHelpers";

import useDashboardData from "../../hooks/useDashboardData";

import { useLanguage } from "../../context/LanguageContext";

import "./Dashboard.css";

function Dashboard() {
  const { t, language, setLanguage } =
    useLanguage();

  const authSession = getAuthSession();

  const farmerId =
    authSession?.user?.id;

  // ================================================
  // NETWORK STATUS
  // Single source of truth for Dashboard UI
  // ================================================

  const {
    isOffline,
  } = useNetworkStatus();

  // ================================================
  // DASHBOARD DATA
  // ================================================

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
  } = useDashboardData({
    farmerId,
    language,
  });

  // ================================================
  // LOGIN CHECK
  // ================================================

  if (!farmerId) {
    return (
      <main className="dashboard-page">
        <div className="error-card">
          <div className="error-icon">
            ⚠️
          </div>

          <h2>
            {language === "hi"
              ? "लॉगिन आवश्यक है"
              : "Login required"}
          </h2>

          <p>
            {language === "hi"
              ? "कृपया पहले लॉगिन करें।"
              : "Please login first."}
          </p>
        </div>
      </main>
    );
  }

  // ================================================
  // LOADING
  // ================================================

  if (loading) {
    return (
      <main className="dashboard-page">
        <div className="loading-card">
          <div className="loading-icon">
            🌾
          </div>

          <h2>
            {t("loading")}
          </h2>

          <p>
            कृपया थोड़ा इंतज़ार करें।
          </p>
        </div>
      </main>
    );
  }

  // ================================================
  // ERROR
  // ================================================

  if (error) {
    return (
      <main className="dashboard-page">
        <div className="error-card">
          <div className="error-icon">
            ⚠️
          </div>

          <h2>
            जानकारी उपलब्ध नहीं है
          </h2>

          <p>
            कृपया इंटरनेट कनेक्शन जाँचें और
            दोबारा कोशिश करें।
          </p>
        </div>
      </main>
    );
  }

  // ================================================
  // DASHBOARD
  // ================================================

  return (
    <main className="dashboard-page">

      {/* =========================================
          OFFLINE STATUS
      ========================================= */}

      {isOffline && (
        <div
          className="offline-mode-banner"
          role="status"
          aria-live="polite"
        >
          <div className="offline-mode-icon">
            📡
          </div>

          <div className="offline-mode-content">
            <strong>
              {language === "hi"
                ? "आप ऑफलाइन हैं"
                : "You are offline"}
            </strong>

            <p>
              {language === "hi"
                ? "इंटरनेट उपलब्ध नहीं है। उपलब्ध सेवाएं आपके सेव किए गए डेटा से चल रही हैं।"
                : "Internet is unavailable. Available services are using your saved data."}
            </p>
          </div>
        </div>
      )}

      {/* =========================================
          HEADER
      ========================================= */}

      <DashboardHeader
        farmer={dashboard.farmer}
        language={language}
        setLanguage={setLanguage}

        /*
          IMPORTANT:
          Same network status used by Dashboard
          is directly passed to Header.
        */
        offlineMode={isOffline}

        t={t}

        onLogout={() => {
          clearAuthSession();
          window.location.href =
            "/login";
        }}
      />

      {/* =========================================
          WEATHER
      ========================================= */}

      <WeatherCard
        weather={weather}
        weatherLoading={weatherLoading}
        weatherError={weatherError}
        selectedFarm={selectedFarm}
      />

      {/* =========================================
          FARMING ADVISORY
      ========================================= */}

      <FarmingAdvice
        weather={weather}
      />

      {/* =========================================
          FARM SUMMARY
      ========================================= */}

      <FarmSummary
        dashboard={dashboard}
        t={t}
      />

      {/* =========================================
          FARMS
      ========================================= */}

      <section className="dashboard-section">

        <div className="section-title">
          <h2>
            🌾 {t("sectionYourFarms")}
          </h2>

          <p>
            {t("viewFarmInformation")}
          </p>
        </div>

        <FarmList
          farms={dashboard.farms}
          farmCrops={farmCrops}
          selectedFarm={selectedFarm}
          setSelectedFarm={setSelectedFarm}
          language={language}
          t={t}
        />

      </section>

      {/* =========================================
          CROP RECOMMENDATIONS
      ========================================= */}

      <CropRecommendation
        language={language}
        cropRecommendations={
          cropRecommendations
        }
        recommendationLoading={
          recommendationLoading
        }
        recommendationError={
          recommendationError
        }
        getRecommendationMessage={
          getRecommendationMessage
        }
        getRecommendationReasonLabel={
          getRecommendationReasonLabel
        }
        getWaterRequirementLabel={
          getWaterRequirementLabel
        }
        getMonthLabel={
          getMonthLabel
        }
      />

      {/* =========================================
          FERTILIZER RECOMMENDATIONS
      ========================================= */}

      <FertilizerAdvice
        language={language}
        recommendations={
          fertilizerRecommendations
        }
        loading={fertilizerLoading}
        error={fertilizerError}
      />

      {/* =========================================
          IRRIGATION RECOMMENDATIONS
      ========================================= */}

      <IrrigationAdvice
        language={language}
        recommendations={
          irrigationRecommendations
        }
        loading={irrigationLoading}
        error={irrigationError}
      />

      {/* =========================================
          SERVICES
      ========================================= */}

      <Services t={t} />

      {/* =========================================
          CHATBOT
      ========================================= */}

      <AssistantCard t={t} />

    </main>
  );
}

export default Dashboard;