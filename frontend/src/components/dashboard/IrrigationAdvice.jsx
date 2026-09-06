import { useEffect, useState } from "react";
import "./IrrigationAdvice.css";

const IrrigationAdvice = ({
  language,
  recommendations,
  loading,
  error,
}) => {
  const isHindi = language === "hi";

  const [selectedAdvice, setSelectedAdvice] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  // -----------------------------------------
// Prevent background page scrolling
// while full advice modal is open
// -----------------------------------------

useEffect(() => {
  if (!selectedAdvice) {
    document.body.style.overflow = "";
    return;
  }

  const previousOverflow =
    document.body.style.overflow;

  document.body.style.overflow = "hidden";

  return () => {
    document.body.style.overflow =
      previousOverflow;
  };
}, [selectedAdvice]);

  // -----------------------------------------
  // Helpers
  // -----------------------------------------

  const formatValue = (value) => {
    if (!value) return "N/A";

    return value
      .toString()
      .replaceAll("_", " ")
      .replace(/\b\w/g, (char) => char.toUpperCase());
  };

  const getWaterRequirement = (value) => {
    if (!value) return "N/A";

    const labels = {
      very_low: isHindi ? "बहुत कम" : "Very Low",
      low: isHindi ? "कम" : "Low",
      medium: isHindi ? "मध्यम" : "Medium",
      high: isHindi ? "अधिक" : "High",
      very_high: isHindi ? "बहुत अधिक" : "Very High",
    };

    return labels[value] || formatValue(value);
  };

  const getPriorityLabel = (priority) => {
    const labels = {
      low: isHindi ? "कम" : "Low",
      medium: isHindi ? "मध्यम" : "Medium",
      high: isHindi ? "अधिक" : "High",
      critical: isHindi ? "महत्वपूर्ण" : "Critical",
    };

    return labels[priority] || formatValue(priority);
  };

  // -----------------------------------------
  // Loading
  // -----------------------------------------

  if (loading) {
    return (
      <section className="dashboard-section irrigation-section">
        <div className="section-title">
          <h2>
            💧{" "}
            {isHindi
              ? "आपके खेत के लिए सिंचाई सलाह"
              : "Irrigation Advice for Your Farm"}
          </h2>

          <p>
            {isHindi
              ? "फसल और उपलब्ध पानी के आधार पर सिंचाई की सलाह"
              : "Irrigation recommendations based on crop and available water"}
          </p>
        </div>

        <div className="recommendation-status">
          💧{" "}
          {isHindi
            ? "सिंचाई की सलाह तैयार की जा रही है..."
            : "Preparing irrigation advice..."}
        </div>
      </section>
    );
  }

  // -----------------------------------------
  // Error
  // -----------------------------------------

  if (error) {
    return (
      <section className="dashboard-section irrigation-section">
        <div className="section-title">
          <h2>
            💧{" "}
            {isHindi
              ? "आपके खेत के लिए सिंचाई सलाह"
              : "Irrigation Advice for Your Farm"}
          </h2>
        </div>

        <div className="recommendation-error">
          {error}
        </div>
      </section>
    );
  }

  // -----------------------------------------
  // Main
  // -----------------------------------------

  return (
    <>
      <section className="dashboard-section irrigation-section">

        {/* Section Header */}
        <div className="section-title">
          <h2>
            💧{" "}
            {isHindi
              ? "आपके खेत के लिए सिंचाई सलाह"
              : "Irrigation Advice for Your Farm"}
          </h2>

          <p>
            {isHindi
              ? "फसल और उपलब्ध पानी के आधार पर सिंचाई की सलाह"
              : "Irrigation recommendations based on crop and available water"}
          </p>
        </div>

        {/* Recommendations */}
       {recommendations?.length > 0 ? (
  <div className="irrigation-carousel">

    {/* Previous Button */}
    {recommendations.length > 1 && (
      <button
        type="button"
        className="irrigation-carousel-arrow irrigation-carousel-prev"
        onClick={() =>
          setCurrentSlide((prev) =>
            prev === 0
              ? recommendations.length - 1
              : prev - 1
          )
        }
        aria-label={
          isHindi
            ? "पिछली सिंचाई सलाह"
            : "Previous irrigation advice"
        }
      >
        ‹
      </button>
    )}

    {/* Slide View */}
    <div className="irrigation-slide-viewport">

      {(() => {
        const item =
          recommendations[currentSlide];

        const crop = item?.crop;
        const advice = item?.advice;

        if (!item) return null;

        return (
          <article
            className="irrigation-card"
            key={advice?._id || currentSlide}
          >

            {/* =====================================
                CARD HEADER
            ====================================== */}

            <div className="irrigation-card-header">

              <div className="irrigation-crop">

                <div className="irrigation-icon">
                  💧
                </div>

                <div>

                  <h3>
                    {crop?.name || "Unknown Crop"}
                  </h3>

                  {crop?.localNames?.length > 0 && (
                    <p>
                      {crop.localNames.join(" • ")}
                    </p>
                  )}

                  {crop?.category && (
                    <span className="irrigation-category">
                      {formatValue(crop.category)}
                    </span>
                  )}

                </div>

              </div>

              {/* Score */}

              <div className="irrigation-score">

                <strong>
                  {item.score}
                </strong>

                <span>
                  {isHindi ? "स्कोर" : "Score"}
                </span>

              </div>

            </div>


            {/* =====================================
                SUMMARY
            ====================================== */}

            <div className="irrigation-summary">

              {/* Water Requirement */}

              <div>

                <span>💦</span>

                <div>

                  <small>
                    {isHindi
                      ? "पानी की आवश्यकता"
                      : "Water Requirement"}
                  </small>

                  <strong>
                    {getWaterRequirement(
                      advice?.waterRequirement
                    )}
                  </strong>

                </div>

              </div>


              {/* Irrigation Frequency */}

              <div>

                <span>⏱️</span>

                <div>

                  <small>
                    {isHindi
                      ? "सिंचाई अंतराल"
                      : "Irrigation Frequency"}
                  </small>

                  <strong>
                    {advice?.frequency?.value
                      ? `${advice.frequency.value} ${
                          advice.frequency.unit
                        }`
                      : "N/A"}
                  </strong>

                </div>

              </div>


              {/* Water Amount */}

              <div>

                <span>💧</span>

                <div>

                  <small>
                    {isHindi
                      ? "पानी की मात्रा"
                      : "Water Amount"}
                  </small>

                  <strong>
                    {advice?.waterAmount?.value
                      ? `${advice.waterAmount.value} ${
                          advice.waterAmount.unit
                        }`
                      : "N/A"}
                  </strong>

                </div>

              </div>

            </div>


            {/* =====================================
                REASONS
            ====================================== */}

            {item.reasons?.length > 0 && (

              <div className="irrigation-reasons">

                <h4>
                  💡{" "}
                  {isHindi
                    ? "क्यों सुझाया गया?"
                    : "Why recommended?"}
                </h4>

                {item.reasons
                  .slice(0, 3)
                  .map((reason, reasonIndex) => (

                    <div
                      className="irrigation-reason"
                      key={`${reason.type}-${reasonIndex}`}
                    >

                      <span>✓</span>

                      <p>
                        {reason.message}
                      </p>

                      <strong>
                        +{reason.points}
                      </strong>

                    </div>

                  ))}

              </div>

            )}


            {/* =====================================
                BEST TIME
            ====================================== */}

            <div className="irrigation-best-time">

              <span>🕐</span>

              <div>

                <small>
                  {isHindi
                    ? "सही समय"
                    : "Best Time"}
                </small>

                <p>
                  {advice?.bestTime || "N/A"}
                </p>

              </div>

            </div>


            {/* =====================================
                FULL ADVICE
            ====================================== */}

            <button
              type="button"
              className="irrigation-details-button"
              onClick={() =>
                setSelectedAdvice(item)
              }
            >

              {isHindi
                ? "पूरी सलाह देखें"
                : "View Full Advice"}

              <span>→</span>

            </button>

          </article>
        );
      })()}

    </div>


    {/* Next Button */}

    {recommendations.length > 1 && (
      <button
        type="button"
        className="irrigation-carousel-arrow irrigation-carousel-next"
        onClick={() =>
          setCurrentSlide((prev) =>
            prev === recommendations.length - 1
              ? 0
              : prev + 1
          )
        }
        aria-label={
          isHindi
            ? "अगली सिंचाई सलाह"
            : "Next irrigation advice"
        }
      >
        ›
      </button>
    )}

  </div>
) : (
          <div className="recommendation-status">
            🌾{" "}
            {isHindi
              ? "इस खेत के लिए अभी सिंचाई सलाह उपलब्ध नहीं है।"
              : "No irrigation advice is available for this farm yet."}
          </div>
        )}

        {recommendations?.length > 1 && (
  <div className="irrigation-carousel-dots">

    {recommendations.map((item, index) => (

      <button
        key={item?.advice?._id || index}
        type="button"
        className={`irrigation-carousel-dot ${
          currentSlide === index
            ? "active"
            : ""
        }`}
        onClick={() =>
          setCurrentSlide(index)
        }
        aria-label={
          isHindi
            ? `सलाह ${index + 1}`
            : `Advice ${index + 1}`
        }
      />

    ))}

  </div>
)}

      </section>


      {/* =================================================
          FULL ADVICE MODAL
      ================================================= */}

      {selectedAdvice && (
        <div
          className="irrigation-modal-overlay"
          onClick={() => setSelectedAdvice(null)}
        >

          <div
            className="irrigation-modal"
            onClick={(event) =>
              event.stopPropagation()
            }
          >

            {/* Modal Header */}

            <div className="irrigation-modal-header">

              <div className="irrigation-modal-title">

                <div className="irrigation-modal-icon">
                  💧
                </div>

                <div>

                  <h2>
                    {selectedAdvice.crop?.name ||
                      "Unknown Crop"}
                  </h2>

                  {selectedAdvice.crop?.localNames
                    ?.length > 0 && (
                    <p>
                      {selectedAdvice.crop.localNames.join(
                        " • "
                      )}
                    </p>
                  )}

                </div>

              </div>

              <button
                type="button"
                className="irrigation-modal-close"
                onClick={() =>
                  setSelectedAdvice(null)
                }
                aria-label="Close"
              >
                ×
              </button>

            </div>


            {/* Modal Content */}

            <div className="irrigation-modal-content">

              {/* Score */}

              <div className="irrigation-modal-score">

                <span>
                  {isHindi
                    ? "उपयुक्तता स्कोर"
                    : "Suitability Score"}
                </span>

                <strong>
                  {selectedAdvice.score}
                </strong>

                <small>
                  / 100
                </small>

              </div>


              {/* Description */}

              {selectedAdvice.advice?.description && (
                <div className="irrigation-detail-box">

                  <h3>
                    📋{" "}
                    {isHindi
                      ? "सिंचाई की जानकारी"
                      : "Irrigation Information"}
                  </h3>

                  <p>
                    {selectedAdvice.advice.description}
                  </p>

                </div>
              )}


              {/* Basic Information */}

              <div className="irrigation-detail-grid">

                <div className="irrigation-detail-item">

                  <span>💦</span>

                  <div>
                    <small>
                      {isHindi
                        ? "पानी की आवश्यकता"
                        : "Water Requirement"}
                    </small>

                    <strong>
                      {getWaterRequirement(
                        selectedAdvice.advice
                          ?.waterRequirement
                      )}
                    </strong>
                  </div>

                </div>


                <div className="irrigation-detail-item">

                  <span>⏱️</span>

                  <div>
                    <small>
                      {isHindi
                        ? "सिंचाई अंतराल"
                        : "Irrigation Frequency"}
                    </small>

                    <strong>
                      {selectedAdvice.advice
                        ?.frequency?.value
                        ? `${selectedAdvice.advice.frequency.value} ${
                            selectedAdvice.advice.frequency.unit
                          }`
                        : "N/A"}
                    </strong>
                  </div>

                </div>


                <div className="irrigation-detail-item">

                  <span>💧</span>

                  <div>
                    <small>
                      {isHindi
                        ? "पानी की मात्रा"
                        : "Water Amount"}
                    </small>

                    <strong>
                      {selectedAdvice.advice
                        ?.waterAmount?.value
                        ? `${selectedAdvice.advice.waterAmount.value} ${
                            selectedAdvice.advice.waterAmount.unit
                          }`
                        : "N/A"}
                    </strong>
                  </div>

                </div>


                <div className="irrigation-detail-item">

                  <span>🕐</span>

                  <div>
                    <small>
                      {isHindi
                        ? "सही समय"
                        : "Best Time"}
                    </small>

                    <strong>
                      {selectedAdvice.advice?.bestTime ||
                        "N/A"}
                    </strong>
                  </div>

                </div>

              </div>


              {/* Growth Stages */}

              {selectedAdvice.advice?.growthStages
                ?.length > 0 && (
                <div className="irrigation-detail-box">

                  <h3>
                    🌱{" "}
                    {isHindi
                      ? "फसल की वृद्धि अवस्था"
                      : "Crop Growth Stages"}
                  </h3>

                  <div className="irrigation-stage-list">

                    {selectedAdvice.advice.growthStages.map(
                      (stage, index) => (
                        <div
                          className="irrigation-stage"
                          key={stage._id || index}
                        >

                          <div className="irrigation-stage-number">
                            {index + 1}
                          </div>

                          <div className="irrigation-stage-content">

                            <div className="irrigation-stage-header">

                              <h4>
                                {stage.stage}
                              </h4>

                              <span
                                className={`priority-${stage.priority}`}
                              >
                                {getPriorityLabel(
                                  stage.priority
                                )}
                              </span>

                            </div>

                            <p>
                              {stage.irrigation}
                            </p>

                          </div>

                        </div>
                      )
                    )}

                  </div>

                </div>
              )}


              {/* Recommended Methods */}

              {selectedAdvice.advice
                ?.recommendedMethods?.length > 0 && (
                <div className="irrigation-detail-box">

                  <h3>
                    🚜{" "}
                    {isHindi
                      ? "अनुशंसित सिंचाई विधियां"
                      : "Recommended Irrigation Methods"}
                  </h3>

                  <div className="irrigation-tag-list">

                    {selectedAdvice.advice.recommendedMethods.map(
                      (method, index) => (
                        <span key={index}>
                          ✓ {method}
                        </span>
                      )
                    )}

                  </div>

                </div>
              )}


              {/* Precautions */}

              {selectedAdvice.advice?.precautions
                ?.length > 0 && (
                <div className="irrigation-detail-box irrigation-precautions">

                  <h3>
                    ⚠️{" "}
                    {isHindi
                      ? "सावधानियां"
                      : "Precautions"}
                  </h3>

                  <ul>

                    {selectedAdvice.advice.precautions.map(
                      (precaution, index) => (
                        <li key={index}>
                          {precaution}
                        </li>
                      )
                    )}

                  </ul>

                </div>
              )}

            </div>


            {/* Modal Footer */}

            <div className="irrigation-modal-footer">

              <button
                type="button"
                onClick={() =>
                  setSelectedAdvice(null)
                }
              >
                {isHindi
                  ? "बंद करें"
                  : "Close"}
              </button>

            </div>

          </div>

        </div>
      )}
    </>
  );
};

export default IrrigationAdvice;