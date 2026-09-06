import { useEffect, useState } from "react";

import { useLanguage } from "../../context/LanguageContext";
import { useNavigate } from "react-router-dom";

import {
  getDiseaseHistory,
  deleteDiseaseHistory,
  clearDiseaseHistory,
} from "../../services/storage/offlineStorage";

import "./DiseaseHistory.css";

function DiseaseHistory() {
  const { language } = useLanguage();
  const navigate = useNavigate();

  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const text = {
    hi: {
      title: "बीमारी की जाँच का इतिहास",
      subtitle:
        "आपकी पिछली फसल बीमारी की जाँच यहाँ सुरक्षित है",

      back: "डैशबोर्ड पर वापस जाएँ",
      viewReport: "पूरी रिपोर्ट देखें",

      loading: "इतिहास लोड हो रहा है...",

      emptyTitle: "अभी कोई जाँच नहीं है",
      emptyText:
        "जब आप फसल की बीमारी की जाँच करेंगे, तो परिणाम यहाँ दिखाई देंगे।",

      startDetection: "बीमारी की जाँच करें",

      confidence: "भरोसा",
      severity: "गंभीरता",

      symptoms: "लक्षण",
      treatment: "उपचार",
      prevention: "बचाव",

      delete: "हटाएँ",
      clearAll: "पूरा इतिहास हटाएँ",

      confirmDelete:
        "क्या आप यह जाँच हटाना चाहते हैं?",

      confirmClear:
        "क्या आप बीमारी की जाँच का पूरा इतिहास हटाना चाहते हैं?",

      online: "ऑनलाइन",
      offline: "ऑफलाइन",

      high: "उच्च",
      moderate: "मध्यम",
      low: "कम",

      noKnowledge:
        "इस बीमारी की अतिरिक्त जानकारी उपलब्ध नहीं है।",
    },

    en: {
      title: "Disease Detection History",
      subtitle:
        "Your previous crop disease checks are saved here",

      back: "Back to Dashboard",
      viewReport: "View Full Report",

      loading: "Loading history...",

      emptyTitle: "No checks yet",
      emptyText:
        "Your disease detection results will appear here after you check a crop.",

      startDetection: "Check Crop Disease",

      confidence: "Confidence",
      severity: "Severity",

      symptoms: "Symptoms",
      treatment: "Treatment",
      prevention: "Prevention",

      delete: "Delete",
      clearAll: "Clear All History",

      confirmDelete:
        "Do you want to delete this detection?",

      confirmClear:
        "Do you want to delete the complete disease detection history?",

      online: "Online",
      offline: "Offline",

      high: "High",
      moderate: "Moderate",
      low: "Low",

      noKnowledge:
        "Additional disease information is not available.",
    },
  };

  const t = text[language] || text.en;

  /* =========================================================
     LOAD HISTORY
  ========================================================= */

  const loadHistory = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getDiseaseHistory();

      setHistory(data || []);
    } catch (error) {
      console.error(
        "Failed to load disease history:",
        error
      );

      setError(
        language === "hi"
          ? "बीमारी का इतिहास लोड नहीं हो सका।"
          : "Disease history could not be loaded."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadHistory();
  }, []);

  /* =========================================================
     DELETE ONE
  ========================================================= */

  const handleDelete = async (historyId) => {
    const confirmed = window.confirm(
      t.confirmDelete
    );

    if (!confirmed) {
      return;
    }

    try {
      await deleteDiseaseHistory(historyId);

      setHistory((current) =>
        current.filter(
          (item) => item.id !== historyId
        )
      );
    } catch (error) {
      console.error(
        "Failed to delete disease history:",
        error
      );
    }
  };

  /* =========================================================
     CLEAR ALL
  ========================================================= */

  const handleClearAll = async () => {
    if (history.length === 0) {
      return;
    }

    const confirmed = window.confirm(
      t.confirmClear
    );

    if (!confirmed) {
      return;
    }

    try {
      await clearDiseaseHistory();

      setHistory([]);
    } catch (error) {
      console.error(
        "Failed to clear disease history:",
        error
      );
    }
  };

  /* =========================================================
     DATE FORMAT
  ========================================================= */

  const formatDate = (dateValue) => {
    if (!dateValue) {
      return "";
    }

    const date = new Date(dateValue);

    if (Number.isNaN(date.getTime())) {
      return "";
    }

    return date.toLocaleString(
      language === "hi"
        ? "hi-IN"
        : "en-IN",
      {
        dateStyle: "medium",
        timeStyle: "short",
      }
    );
  };

  /* =========================================================
     CONFIDENCE LABEL
  ========================================================= */

  const getConfidenceLabel = (level) => {
    if (level === "high") {
      return t.high;
    }

    if (level === "moderate") {
      return t.moderate;
    }

    return t.low;
  };

  /* =========================================================
     SEVERITY LABEL
  ========================================================= */

  const getSeverityLabel = (severity) => {
    if (language === "hi") {
      if (severity === "critical") {
        return "बहुत गंभीर";
      }

      if (severity === "high") {
        return "गंभीर";
      }

      if (severity === "medium") {
        return "मध्यम";
      }

      return "कम";
    }

    if (severity === "critical") {
      return "Critical";
    }

    if (severity === "high") {
      return "High";
    }

    if (severity === "medium") {
      return "Medium";
    }

    return "Low";
  };

  /* =========================================================
     BACK
  ========================================================= */

  const handleBack = () => {
    navigate("/dashboard");
  };

  /* =========================================================
     EMPTY / LOADING
  ========================================================= */

  if (loading) {
    return (
      <main className="disease-history-page">
        <div className="disease-history-container">

          <div className="disease-history-loading">
            <div className="disease-history-spinner" />

            <p>
              {t.loading}
            </p>
          </div>

        </div>
      </main>
    );
  }

  return (
    <main className="disease-history-page">
      <div className="disease-history-container">

        {/* =================================================
            HEADER
        ================================================= */}

        <header className="disease-history-header">

          <button
            type="button"
            className="disease-history-back"
            onClick={handleBack}
          >
            ← {t.back}
          </button>

          <div className="disease-history-title-row">

            <div
              className="disease-history-icon"
              aria-hidden="true"
            >
              🩺
            </div>

            <div>
              <h1>
                {t.title}
              </h1>

              <p>
                {t.subtitle}
              </p>
            </div>

          </div>

        </header>

        {/* =================================================
            ERROR
        ================================================= */}

        {error && (
          <div
            className="disease-history-error"
            role="alert"
          >
            ⚠️ {error}
          </div>
        )}

        {/* =================================================
            EMPTY STATE
        ================================================= */}

        {history.length === 0 ? (

          <section className="disease-history-empty">

            <div
              className="disease-history-empty-icon"
              aria-hidden="true"
            >
              🩺
            </div>

            <h2>
              {t.emptyTitle}
            </h2>

            <p>
              {t.emptyText}
            </p>

            <button
              type="button"
              className="disease-history-primary-button"
              onClick={() => {
                navigate("/disease-detection");
              }}
            >
              🔍 {t.startDetection}
            </button>

          </section>

        ) : (

          <>
            {/* =================================================
                HISTORY HEADER
            ================================================= */}

            <div className="disease-history-toolbar">

              <div>
                <strong>
                  {history.length}
                </strong>

                <span>
                  {language === "hi"
                    ? " पिछली जाँच"
                    : " previous checks"}
                </span>
              </div>

              <button
                type="button"
                className="disease-history-clear-button"
                onClick={handleClearAll}
              >
                🗑️ {t.clearAll}
              </button>

            </div>

            {/* =================================================
                HISTORY LIST
            ================================================= */}

            <div className="disease-history-list">

              {history.map((entry) => {

                const result =
                  entry?.data;

                const prediction =
                  result?.prediction;

                const knowledge =
                  result?.knowledge;

                if (!prediction) {
                  return null;
                }

                return (
                  <article
                    className="disease-history-card"
                    key={entry.id}
                  >

                    {/* CARD HEADER */}

                    <div className="disease-history-card-header">

                      <div>

                        <span className="disease-history-date">
                          {formatDate(
                            entry.cachedAt
                          )}
                        </span>

                        <h2>
                          {prediction.displayName}
                        </h2>

                        {knowledge?.localName && (
                          <p>
                            {knowledge.localName}
                          </p>
                        )}

                      </div>

                      <button
                        type="button"
                        className="disease-history-delete"
                        onClick={() =>
                          handleDelete(
                            entry.id
                          )
                        }
                        aria-label={t.delete}
                        title={t.delete}
                      >
                        🗑️
                      </button>

                    </div>

                    {/* STATUS */}

                    <div className="disease-history-status">

                      <div className="disease-history-confidence">

                        <span>
                          {t.confidence}
                        </span>

                        <strong>
                          {prediction.confidence}%
                        </strong>

                        <small>
                          {getConfidenceLabel(
                            prediction.confidenceLevel
                          )}
                        </small>

                      </div>

                      {knowledge?.severity && (
                        <div className="disease-history-severity">

                          <span>
                            {t.severity}
                          </span>

                          <strong
                            className={`disease-history-severity-badge disease-history-severity-${knowledge.severity}`}
                          >
                            {getSeverityLabel(
                              knowledge.severity
                            )}
                          </strong>

                        </div>
                      )}

                    </div>

                    {/* DESCRIPTION */}

                    {knowledge?.description && (
                      <p className="disease-history-description">
                        {knowledge.description}
                      </p>
                    )}

                    {/* QUICK INFORMATION */}

                    {knowledge && (
                      <div className="disease-history-info-grid">

                        <div>
                          <strong>
                            🔎 {t.symptoms}
                          </strong>

                          <span>
                            {knowledge.symptoms?.length ||
                              0}
                          </span>
                        </div>

                        <div>
                          <strong>
                            💊 {t.treatment}
                          </strong>

                          <span>
                            {knowledge.treatment?.length ||
                              0}
                          </span>
                        </div>

                        <div>
                          <strong>
                            🛡️ {t.prevention}
                          </strong>

                          <span>
                            {knowledge.prevention?.length ||
                              0}
                          </span>
                        </div>

                      </div>
                    )}

                    {/* SOURCE */}

                    <div className="disease-history-source">

                      <span>
                        {entry.source === "offline"
                          ? "📱"
                          : "🌐"}
                      </span>

                      <span>
                        {entry.source === "offline"
                          ? t.offline
                          : t.online}
                      </span>

                    </div>

                    <div className="disease-history-card-actions">
                      <button
                        type="button"
                        className="disease-history-view-button"
                        onClick={() =>
                          navigate(
                            `/disease-history/detail?id=${encodeURIComponent(
                              entry.id
                            )}`
                          )
                        }
                      >
                        <span aria-hidden="true">👁️</span>
                        {t.viewReport}
                        <span
                          className="disease-history-view-arrow"
                          aria-hidden="true"
                        >
                          →
                        </span>
                      </button>
                    </div>

                  </article>
                );
              })}

            </div>

          </>
        )}

      </div>
    </main>
  );
}

export default DiseaseHistory;