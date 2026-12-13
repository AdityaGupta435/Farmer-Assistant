import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  saveDiseaseHistory,
} from "../../services/storage/offlineStorage.js";

import { useLanguage } from "../../context/LanguageContext";

import "./DiseaseDetection.css";

function DiseaseDetection() {
  const { language } = useLanguage();
  const navigate = useNavigate();

  const fileInputRef = useRef(null);

  const [selectedImage, setSelectedImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const [openSection, setOpenSection] = useState("symptoms");

  const text = {
    hi: {
      title: "फसल की बीमारी की जाँच",
      subtitle:
        "फसल के पत्ते की साफ फोटो लेकर बीमारी की जाँच करें",

      uploadTitle: "फसल की फोटो चुनें",
      uploadDescription:
        "JPG, PNG या WEBP फोटो अपलोड करें",

      choosePhoto: "फोटो चुनें",
      changePhoto: "फोटो बदलें",
      analyze: "बीमारी की जाँच करें",
      analyzing: "जाँच हो रही है...",
      remove: "हटाएँ",

      supported: "अधिकतम फोटो आकार: 5 MB",

      back: "डैशबोर्ड पर वापस जाएँ",
      history: "जाँच इतिहास देखें",

      invalidType:
        "कृपया JPG, JPEG, PNG या WEBP फोटो चुनें।",

      tooLarge:
        "फोटो का आकार 5 MB से कम होना चाहिए।",

      detectionResult: "जाँच का परिणाम",
      symptoms: "लक्षण",
      treatment: "उपचार",
      prevention: "बचाव",
      severity: "बीमारी की गंभीरता",
      causes: "संभावित कारण",
      organicControl: "जैविक नियंत्रण",
      chemicalControl: "रासायनिक नियंत्रण",
      otherResults: "अन्य संभावित परिणाम",

      betterResults: "बेहतर परिणाम के लिए",

      betterResultsText:
        "पत्ते की साफ और अच्छी रोशनी वाली फोटो लें। कोशिश करें कि पत्ता फोटो में स्पष्ट दिखाई दे।",

      highSafety:
        "मॉडल का अनुमान मजबूत है, लेकिन अंतिम पुष्टि के लिए पौधे के वास्तविक लक्षणों की जाँच करें।",

      moderateSafety:
        "अनुमान मध्यम है। किसी विशेषज्ञ से पुष्टि करना बेहतर रहेगा।",

      lowSafety:
        "अनुमान कम है। इस परिणाम के आधार पर उपचार शुरू न करें। विशेषज्ञ से पुष्टि करें।",
    },

    en: {
      title: "Crop Disease Detection",
      subtitle:
        "Take a clear photo of the crop leaf to check for disease",

      uploadTitle: "Select Crop Photo",
      uploadDescription:
        "Upload a JPG, PNG or WEBP image",

      choosePhoto: "Choose Photo",
      changePhoto: "Change Photo",
      analyze: "Check Disease",
      analyzing: "Analyzing...",
      remove: "Remove",

      supported: "Maximum image size: 5 MB",

      back: "Back to Dashboard",
      history: "View Check History",

      invalidType:
        "Please select a JPG, JPEG, PNG or WEBP image.",

      tooLarge:
        "Image size must be less than 5 MB.",

      detectionResult: "Detection Result",
      symptoms: "Symptoms",
      treatment: "Treatment",
      prevention: "Prevention",
      severity: "Disease Severity",
      causes: "Possible Causes",
      organicControl: "Organic Control",
      chemicalControl: "Chemical Control",
      otherResults: "Other Possible Results",

      betterResults: "For better results",

      betterResultsText:
        "Take a clear, well-lit photo of the leaf. Make sure the leaf is clearly visible in the image.",

      highSafety:
        "The model prediction is strong, but verify the actual plant symptoms before taking action.",

      moderateSafety:
        "Confidence is moderate. Consider verifying the result with an agricultural expert.",

      lowSafety:
        "Confidence is low. Do not start treatment based only on this result. Verify with an agricultural expert.",
    },
  };

  const t = text[language] || text.en;

  /* =========================
     TOGGLE RESULT SECTION
  ========================= */

  const toggleSection = (section) => {
    setOpenSection((current) =>
      current === section ? "" : section
    );
  };

  /* =========================
     FILE CHANGE
  ========================= */

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];

    setError("");
    setResult(null);

    if (!file) {
      return;
    }

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      setError(t.invalidType);

      event.target.value = "";

      return;
    }

    const maxSize = 5 * 1024 * 1024;

    if (file.size > maxSize) {
      setError(t.tooLarge);

      event.target.value = "";

      return;
    }

    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }

    const url = URL.createObjectURL(file);

    setSelectedImage(file);
    setPreviewUrl(url);
  };

  /* =========================
     CHOOSE PHOTO
  ========================= */

  const handleChoosePhoto = () => {
    fileInputRef.current?.click();
  };

  /* =========================
     REMOVE PHOTO
  ========================= */

  const handleRemove = () => {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }

    setSelectedImage(null);
    setPreviewUrl("");
    setError("");
    setResult(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  /* =========================
     DISEASE ANALYSIS
  ========================= */

  const handleAnalyze = async () => {
    if (!selectedImage) {
      return;
    }

    setError("");
    setLoading(true);
    setResult(null);

    try {
      const formData = new FormData();
      formData.append("image", selectedImage);

      const BASE_URL = import.meta.env.DEV ? "http://localhost:5000" : "";
      const response = await fetch(`${BASE_URL}/api/diseases/predict`, {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Disease prediction failed."
        );
      }

      setResult(data);
      setOpenSection("symptoms");

      try {
        await saveDiseaseHistory(data);
      } catch (historyError) {
        console.error(
          "Failed to save disease history:",
          historyError
        );
      }
    } catch (error) {
      console.error(
        "Disease detection error:",
        error
      );

      setError(
        language === "hi"
          ? "बीमारी की जाँच नहीं हो सकी। कृपया दोबारा प्रयास करें।"
          : "Disease detection failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  /* =========================
     BACK TO DASHBOARD
  ========================= */

  const handleBack = () => {
    navigate("/dashboard");
  };

  /* =========================
     SAFETY MESSAGE
  ========================= */

  const getSafetyMessage = () => {
    const level =
      result?.prediction?.confidenceLevel;

    if (level === "high") {
      return t.highSafety;
    }

    if (level === "moderate") {
      return t.moderateSafety;
    }

    return t.lowSafety;
  };

  /* =========================
     FORMAT PREDICTION NAME
  ========================= */

  const formatPredictionName = (name) => {
    if (!name) {
      return "";
    }

    return name
      .replace(/^\d+_/, "")
      .replace(/_/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  };

  return (
    <main className="disease-page">
      <div className="disease-container">

        {/* =========================
            HEADER
        ========================= */}

        <header className="disease-header">

          <div className="disease-header-actions">
            <button
              type="button"
              className="disease-back-button"
              onClick={handleBack}
            >
              <span aria-hidden="true">
                ←
              </span>

              {t.back}
            </button>

            <button
              type="button"
              className="disease-history-button"
              onClick={() => navigate("/disease-history")}
            >
              <span aria-hidden="true">
                📋
              </span>

              {t.history}
            </button>
          </div>

          <div className="disease-heading">

            <div
              className="disease-heading-icon"
              aria-hidden="true"
            >
              🦠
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

        {/* =========================
            UPLOAD CARD
        ========================= */}

        <section
          className="disease-upload-card"
          aria-labelledby="disease-upload-title"
        >

          <div className="disease-card-heading">

            <div>
              <h2 id="disease-upload-title">
                {t.uploadTitle}
              </h2>

              <p>
                {t.uploadDescription}
              </p>
            </div>

            <div
              className="disease-camera-icon"
              aria-hidden="true"
            >
              📷
            </div>

          </div>

          {/* FILE INPUT */}

          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="disease-hidden-input"
            onChange={handleFileChange}
            aria-label={t.choosePhoto}
          />

          {/* =========================
              NO IMAGE
          ========================= */}

          {!previewUrl ? (

            <button
              type="button"
              className="disease-dropzone"
              onClick={handleChoosePhoto}
            >

              <div
                className="disease-upload-icon"
                aria-hidden="true"
              >
                ↑
              </div>

              <strong>
                {t.choosePhoto}
              </strong>

              <span>
                {t.uploadDescription}
              </span>

            </button>

          ) : (

            /* =========================
               IMAGE PREVIEW
            ========================= */

            <div className="disease-preview-area">

              <div className="disease-image-wrapper">

                <img
                  src={previewUrl}
                  alt={
                    language === "hi"
                      ? "चुनी गई फसल की फोटो"
                      : "Selected crop"
                  }
                  className="disease-preview-image"
                />

              </div>

              <div className="disease-file-info">

                <div className="disease-file-details">

                  <span
                    className="disease-file-icon"
                    aria-hidden="true"
                  >
                    🖼️
                  </span>

                  <div>

                    <strong>
                      {selectedImage?.name}
                    </strong>

                    <small>
                      {(
                        selectedImage.size /
                        (1024 * 1024)
                      ).toFixed(2)}{" "}
                      MB
                    </small>

                  </div>

                </div>

                <button
                  type="button"
                  className="disease-remove-button"
                  onClick={handleRemove}
                >
                  {t.remove}
                </button>

              </div>

            </div>
          )}

          {/* =========================
              ERROR
          ========================= */}

          {error && (
            <div
              className="disease-error"
              role="alert"
            >
              <span aria-hidden="true">
                ⚠️
              </span>

              <span>
                {error}
              </span>
            </div>
          )}

          {/* =========================
              ACTIONS
          ========================= */}

          <div className="disease-actions">

            {previewUrl && (
              <button
                type="button"
                className="disease-change-button"
                onClick={handleChoosePhoto}
                disabled={loading}
              >
                {t.changePhoto}
              </button>
            )}

            <button
              type="button"
              className="disease-analyze-button"
              disabled={
                !selectedImage || loading
              }
              onClick={handleAnalyze}
            >
              <span aria-hidden="true">
                {loading ? "⏳" : "🔍"}
              </span>

              {loading
                ? t.analyzing
                : t.analyze}
            </button>

          </div>

          <div className="disease-supported">

            <span aria-hidden="true">
              ✓
            </span>

            {t.supported}

          </div>

        </section>

        {/* =========================
            PHOTO TIPS
        ========================= */}

        <section className="disease-info-card">

          <div
            className="disease-info-icon"
            aria-hidden="true"
          >
            💡
          </div>

          <div>
            <strong>
              {t.betterResults}
            </strong>

            <p>
              {t.betterResultsText}
            </p>
          </div>

        </section>

        {/* =========================
            RESULT
        ========================= */}

        {result && (
          <section className="disease-result-card">

            {/* RESULT HEADER */}

            <div className="disease-result-header">

              <div>

                <span className="disease-result-label">
                  {t.detectionResult}
                </span>

                <h2>
                  {result.prediction.displayName}
                </h2>

                {result.knowledge?.localName && (
                  <p>
                    {result.knowledge.localName}
                  </p>
                )}

              </div>

              {/* <div className="disease-confidence">

                <strong>
                  {result.prediction.confidence}%
                </strong>

                <span>
                  {result.prediction.confidenceLevel}
                </span>

              </div> */}

              <div className="disease-confidence">
  <strong>
    {result.prediction.confidence}%
  </strong>

  <span>
    {result.prediction.confidenceLevel === "high"
      ? language === "hi"
        ? "उच्च भरोसा"
        : "High confidence"
      : result.prediction.confidenceLevel === "moderate"
        ? language === "hi"
          ? "मध्यम भरोसा"
          : "Moderate confidence"
        : language === "hi"
          ? "कम भरोसा"
          : "Low confidence"}
  </span>

  <div className="disease-confidence-bar">
    <div
      className="disease-confidence-fill"
      style={{
        width: `${Math.min(
          result.prediction.confidence,
          100
        )}%`,
      }}
    />
  </div>
</div>

            </div>

            {/* =========================
                KNOWLEDGE
            ========================= */}

            {result.knowledge && (
              <>

                {/* DESCRIPTION */}

                <div className="disease-result-description">
                  {result.knowledge.description}
                </div>

                {/* =========================
                    SYMPTOMS
                ========================= */}

                <div className="disease-accordion-section">

                  <button
                    type="button"
                    className="disease-accordion-header"
                    onClick={() =>
                      toggleSection("symptoms")
                    }
                    aria-expanded={
                      openSection === "symptoms"
                    }
                  >

                    <span>
                      🔎 {t.symptoms}
                    </span>

                    <span>
                      {openSection === "symptoms"
                        ? "−"
                        : "+"}
                    </span>

                  </button>

                  {openSection === "symptoms" && (
                    <div className="disease-accordion-content">

                      <ul>
                        {result.knowledge.symptoms?.map(
                          (item, index) => (
                            <li key={index}>
                              {item}
                            </li>
                          )
                        )}
                      </ul>

                    </div>
                  )}

                </div>

                {/* =========================
                    SEVERITY
                ========================= */}

                <div className="disease-result-section">

                  <h3>
                    {t.severity}
                  </h3>

                  <span
  className={`disease-severity disease-severity-${result.knowledge.severity}`}
>
  {result.knowledge.severity === "critical"
    ? language === "hi"
      ? "बहुत गंभीर"
      : "Critical"
    : result.knowledge.severity === "high"
      ? language === "hi"
        ? "गंभीर"
        : "High"
      : result.knowledge.severity === "medium"
        ? language === "hi"
          ? "मध्यम"
          : "Medium"
        : language === "hi"
          ? "कम"
          : "Low"}
</span>

                </div>

                {/* =========================
                    CAUSES
                ========================= */}

                <div className="disease-result-section">

                  <h3>
                    {t.causes}
                  </h3>

                  <ul>
                    {result.knowledge.causes?.map(
                      (item, index) => (
                        <li key={index}>
                          {item}
                        </li>
                      )
                    )}
                  </ul>

                </div>

                {/* =========================
                    TREATMENT
                ========================= */}

                <div className="disease-accordion-section">

                  <button
                    type="button"
                    className="disease-accordion-header"
                    onClick={() =>
                      toggleSection("treatment")
                    }
                    aria-expanded={
                      openSection === "treatment"
                    }
                  >

                    <span>
                      💊 {t.treatment}
                    </span>

                    <span>
                      {openSection === "treatment"
                        ? "−"
                        : "+"}
                    </span>

                  </button>

                  {openSection === "treatment" && (
                    <div className="disease-accordion-content">

                      <ul>
                        {result.knowledge.treatment?.map(
                          (item, index) => (
                            <li key={index}>
                              {item}
                            </li>
                          )
                        )}
                      </ul>

                    </div>
                  )}

                </div>

                {/* =========================
                    ORGANIC CONTROL
                ========================= */}

                <div className="disease-result-section">

                  <h3>
                    {t.organicControl}
                  </h3>

                  <ul>
                    {result.knowledge.organicControl?.map(
                      (item, index) => (
                        <li key={index}>
                          {item}
                        </li>
                      )
                    )}
                  </ul>

                </div>

                {/* =========================
                    CHEMICAL CONTROL
                ========================= */}

                <div className="disease-result-section">

                  <h3>
                    {t.chemicalControl}
                  </h3>

                  <ul>
                    {result.knowledge.chemicalControl?.map(
                      (item, index) => (
                        <li key={index}>
                          {item}
                        </li>
                      )
                    )}
                  </ul>

                </div>

                {/* =========================
                    PREVENTION
                ========================= */}

                <div className="disease-accordion-section">

                  <button
                    type="button"
                    className="disease-accordion-header"
                    onClick={() =>
                      toggleSection("prevention")
                    }
                    aria-expanded={
                      openSection === "prevention"
                    }
                  >

                    <span>
                      🛡️ {t.prevention}
                    </span>

                    <span>
                      {openSection === "prevention"
                        ? "−"
                        : "+"}
                    </span>

                  </button>

                  {openSection === "prevention" && (
                    <div className="disease-accordion-content">

                      <ul>
                        {result.knowledge.prevention?.map(
                          (item, index) => (
                            <li key={index}>
                              {item}
                            </li>
                          )
                        )}
                      </ul>

                    </div>
                  )}

                </div>

              </>
            )}

            {/* =========================
                OTHER PREDICTIONS
            ========================= */}

            <div className="disease-top-predictions">

              <h3>
                {t.otherResults}
              </h3>

              <div className="disease-prediction-list">

                {result.prediction.topPredictions
                  ?.slice(1)
                  .map((item) => (
                    <div
                      className="disease-prediction-item"
                      key={item.rank}
                    >

                      <span>
                        #{item.rank}
                      </span>

                      <strong>
                        {formatPredictionName(
                          item.class
                        )}
                      </strong>

                      <b>
                        {item.confidence}%
                      </b>

                    </div>
                  ))}

              </div>

            </div>

            {/* =========================
                SAFETY MESSAGE
            ========================= */}

            <div
              className={`disease-safety-message disease-safety-${result.prediction.confidenceLevel}`}
            >

              <span>
  {result.prediction.confidenceLevel === "high"
    ? language === "hi"
      ? "उच्च भरोसा"
      : "High confidence"
    : result.prediction.confidenceLevel === "moderate"
      ? language === "hi"
        ? "मध्यम भरोसा"
        : "Moderate confidence"
      : language === "hi"
        ? "कम भरोसा"
        : "Low confidence"}
</span>

              <span>
                {getSafetyMessage()}
              </span>

            </div>

          </section>
        )}

      </div>
    </main>
  );
}

export default DiseaseDetection;