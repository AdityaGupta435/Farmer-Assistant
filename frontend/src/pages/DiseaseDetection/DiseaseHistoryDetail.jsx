import { useEffect, useState } from "react";
import { useLanguage } from "../../context/LanguageContext";

import {
  getDiseaseHistoryItem,
} from "../../services/storage/offlineStorage";

import "./DiseaseHistoryDetail.css";

function DiseaseHistoryDetail() {
  const { language } = useLanguage();

  const [entry, setEntry] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const text = {
    hi: {
      back: "बीमारी के इतिहास पर वापस जाएँ",
      title: "बीमारी की जाँच रिपोर्ट",
      loading: "रिपोर्ट लोड हो रही है...",
      notFound: "रिपोर्ट नहीं मिली।",
      confidence: "मॉडल का भरोसा",
      severity: "बीमारी की गंभीरता",
      symptoms: "लक्षण",
      causes: "संभावित कारण",
      treatment: "उपचार",
      organic: "जैविक नियंत्रण",
      chemical: "रासायनिक नियंत्रण",
      prevention: "बचाव",
      source: "जाँच का स्रोत",
      online: "ऑनलाइन",
      offline: "ऑफलाइन",
      safety: "महत्वपूर्ण सूचना",
      high: "उच्च भरोसा",
      moderate: "मध्यम भरोसा",
      low: "कम भरोसा",
    },

    en: {
      back: "Back to Disease History",
      title: "Disease Detection Report",
      loading: "Loading report...",
      notFound: "Report not found.",
      confidence: "Model Confidence",
      severity: "Disease Severity",
      symptoms: "Symptoms",
      causes: "Possible Causes",
      treatment: "Treatment",
      organic: "Organic Control",
      chemical: "Chemical Control",
      prevention: "Prevention",
      source: "Detection Source",
      online: "Online",
      offline: "Offline",
      safety: "Important Information",
      high: "High confidence",
      moderate: "Moderate confidence",
      low: "Low confidence",
    },
  };

  const t = text[language] || text.en;

  /* =========================================================
     LOAD REPORT
  ========================================================= */

  useEffect(() => {
    const loadReport = async () => {
      try {
        const params = new URLSearchParams(
          window.location.search
        );

        const historyId =
          params.get("id");

        if (!historyId) {
          setError(t.notFound);
          return;
        }

        const data =
          await getDiseaseHistoryItem(
            historyId
          );

        if (!data) {
          setError(t.notFound);
          return;
        }

        setEntry({
          id: historyId,
          ...data,
        });
      } catch (err) {
        console.error(
          "Failed to load disease report:",
          err
        );

        setError(t.notFound);
      } finally {
        setLoading(false);
      }
    };

    loadReport();
  }, []);

  /* =========================================================
     HELPERS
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
        dateStyle: "full",
        timeStyle: "short",
      }
    );
  };

  const goBack = () => {
    window.location.href =
      "/disease-history";
  };

  /* =========================================================
     LOADING
  ========================================================= */

  if (loading) {
    return (
      <main className="disease-detail-page">
        <div className="disease-detail-loading">
          <div className="disease-detail-spinner" />
          <p>{t.loading}</p>
        </div>
      </main>
    );
  }

  /* =========================================================
     ERROR
  ========================================================= */

  if (error || !entry?.data) {
    return (
      <main className="disease-detail-page">
        <div className="disease-detail-container">

          <button
            type="button"
            className="disease-detail-back"
            onClick={goBack}
          >
            ← {t.back}
          </button>

          <div className="disease-detail-error">
            ⚠️ {error || t.notFound}
          </div>

        </div>
      </main>
    );
  }

  const result = entry.data;
  const prediction = result.prediction;
  const knowledge = result.knowledge;

  return (
    <main className="disease-detail-page">
      <div className="disease-detail-container">

        {/* =================================================
            HEADER
        ================================================= */}

        <header className="disease-detail-header">

          <button
            type="button"
            className="disease-detail-back"
            onClick={goBack}
          >
            ← {t.back}
          </button>

          <div className="disease-detail-title-row">

            <div
              className="disease-detail-icon"
              aria-hidden="true"
            >
              🩺
            </div>

            <div>
              <span>
                {t.title}
              </span>

              <h1>
                {prediction.displayName}
              </h1>

              {knowledge?.localName && (
                <p>
                  {knowledge.localName}
                </p>
              )}

              <small>
                {formatDate(entry.cachedAt)}
              </small>
            </div>

          </div>

        </header>

        {/* =================================================
            SUMMARY
        ================================================= */}

        <section className="disease-detail-summary">

          <div className="disease-detail-confidence">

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

            <div className="disease-detail-progress">
              <div
                style={{
                  width: `${Math.min(
                    prediction.confidence,
                    100
                  )}%`,
                }}
              />
            </div>

          </div>

          {knowledge?.severity && (
            <div className="disease-detail-severity">

              <span>
                {t.severity}
              </span>

              <strong
                className={`detail-severity-${knowledge.severity}`}
              >
                {getSeverityLabel(
                  knowledge.severity
                )}
              </strong>

            </div>
          )}

        </section>

        {/* =================================================
            DESCRIPTION
        ================================================= */}

        {knowledge?.description && (
          <section className="disease-detail-card">

            <h2>
              {prediction.displayName}
            </h2>

            <p className="disease-detail-description">
              {knowledge.description}
            </p>

          </section>
        )}

        {/* =================================================
            SYMPTOMS
        ================================================= */}

        {knowledge?.symptoms?.length > 0 && (
          <section className="disease-detail-card">

            <h2>
              🔎 {t.symptoms}
            </h2>

            <ul>
              {knowledge.symptoms.map(
                (item, index) => (
                  <li key={index}>
                    {item}
                  </li>
                )
              )}
            </ul>

          </section>
        )}

        {/* =================================================
            CAUSES
        ================================================= */}

        {knowledge?.causes?.length > 0 && (
          <section className="disease-detail-card">

            <h2>
              ⚠️ {t.causes}
            </h2>

            <ul>
              {knowledge.causes.map(
                (item, index) => (
                  <li key={index}>
                    {item}
                  </li>
                )
              )}
            </ul>

          </section>
        )}

        {/* =================================================
            TREATMENT
        ================================================= */}

        {knowledge?.treatment?.length > 0 && (
          <section className="disease-detail-card">

            <h2>
              💊 {t.treatment}
            </h2>

            <ul>
              {knowledge.treatment.map(
                (item, index) => (
                  <li key={index}>
                    {item}
                  </li>
                )
              )}
            </ul>

          </section>
        )}

        {/* =================================================
            ORGANIC CONTROL
        ================================================= */}

        {knowledge?.organicControl?.length > 0 && (
          <section className="disease-detail-card">

            <h2>
              🌱 {t.organic}
            </h2>

            <ul>
              {knowledge.organicControl.map(
                (item, index) => (
                  <li key={index}>
                    {item}
                  </li>
                )
              )}
            </ul>

          </section>
        )}

        {/* =================================================
            CHEMICAL CONTROL
        ================================================= */}

        {knowledge?.chemicalControl?.length > 0 && (
          <section className="disease-detail-card">

            <h2>
              🧪 {t.chemical}
            </h2>

            <ul>
              {knowledge.chemicalControl.map(
                (item, index) => (
                  <li key={index}>
                    {item}
                  </li>
                )
              )}
            </ul>

          </section>
        )}

        {/* =================================================
            PREVENTION
        ================================================= */}

        {knowledge?.prevention?.length > 0 && (
          <section className="disease-detail-card">

            <h2>
              🛡️ {t.prevention}
            </h2>

            <ul>
              {knowledge.prevention.map(
                (item, index) => (
                  <li key={index}>
                    {item}
                  </li>
                )
              )}
            </ul>

          </section>
        )}

        {/* =================================================
            SOURCE
        ================================================= */}

        <section className="disease-detail-source">

          <span>
            {entry.source === "offline"
              ? "📱"
              : "🌐"}
          </span>

          <strong>
            {t.source}:
          </strong>

          <span>
            {entry.source === "offline"
              ? t.offline
              : t.online}
          </span>

        </section>

        {/* =================================================
            SAFETY
        ================================================= */}

        <section className="disease-detail-safety">

          <strong>
            ⚠️ {t.safety}
          </strong>

          <p>
            {prediction.safetyMessage}
          </p>

        </section>

      </div>
    </main>
  );
}

export default DiseaseHistoryDetail;