import { useEffect, useState } from "react";
import "./CropRecommendation.css";

const RecommendationCard = ({
  item,
  index,
  language,
  getRecommendationMessage,
  getRecommendationReasonLabel,
  getWaterRequirementLabel,
  getMonthLabel,
}) => {
  const [showDetails, setShowDetails] = useState(false);

  const isHindi = language === "hi";
  const crop = item?.crop;

  const closeModal = () => {
    setShowDetails(false);
  };

  // Escape key
  useEffect(() => {
    if (!showDetails) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        closeModal();
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [showDetails]);

  // Prevent background scroll
  useEffect(() => {
    if (!showDetails) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [showDetails]);

  const cropName = crop?.name || "Unknown Crop";

  const localNames =
    crop?.localNames?.length > 0
      ? crop.localNames.join(" • ")
      : "";

  const duration =
    crop?.durationDays?.min != null &&
    crop?.durationDays?.max != null
      ? `${crop.durationDays.min}-${crop.durationDays.max} ${
          isHindi ? "दिन" : "days"
        }`
      : isHindi
        ? "जानकारी उपलब्ध नहीं"
        : "Not available";

  const yieldInfo =
    crop?.expectedYield?.min != null &&
    crop?.expectedYield?.max != null
      ? `${crop.expectedYield.min} - ${crop.expectedYield.max} ${
          crop.expectedYield.unit || ""
        }`
      : isHindi
        ? "जानकारी उपलब्ध नहीं"
        : "Not available";

  const sowingMonths =
    crop?.sowingMonths?.length > 0
      ? crop.sowingMonths
          .map((month) => getMonthLabel(month, language))
          .join(", ")
      : isHindi
        ? "जानकारी उपलब्ध नहीं"
        : "Not available";

  return (
    <>
      {/* =====================================================
          COMPACT DASHBOARD CARD
      ===================================================== */}

      <article
        className="recommendation-card"
        key={crop?._id || index}
      >
        {/* Header */}
        <div className="recommendation-main">
          <div className="recommendation-icon">
            🌱
          </div>

          <div className="recommendation-info">
            <h3>{cropName}</h3>

            {localNames && (
              <p className="crop-local-name">
                {localNames}
              </p>
            )}

            <span className="crop-category">
              {crop?.category || "other"}
            </span>
          </div>
        </div>

        {/* Score */}
        <div className="recommendation-score">
          <strong>{item?.score ?? 0}</strong>

          <span>
            {isHindi ? "स्कोर" : "Score"}
          </span>
        </div>

        {/* Recommendation message */}
        <div className="recommendation-message">
          <span>✓</span>

          <p>
            {getRecommendationMessage(
              item?.score,
              language
            )}
          </p>
        </div>

        {/* Why recommended - dashboard me limited */}
        {item?.reasons?.length > 0 && (
          <div className="recommendation-reasons">
            <h4>
              💡{" "}
              {isHindi
                ? "क्यों सुझाया गया?"
                : "Why recommended?"}
            </h4>

            <div className="reason-list">
              {item.reasons.slice(0, 3).map(
                (reason, reasonIndex) => (
                  <div
                    className="recommendation-reason"
                    key={`${reason.type}-${reasonIndex}`}
                  >
                    <span className="reason-check">
                      ✓
                    </span>

                    <p>
                      {isHindi
                        ? getRecommendationReasonLabel(
                            reason,
                            language
                          )
                        : reason.message}
                    </p>

                    <strong>
                      +{reason.points}
                    </strong>
                  </div>
                )
              )}
            </div>
          </div>
        )}

        {/* Full Details Button */}
        <button
          type="button"
          className="view-full-details-btn"
          onClick={() => setShowDetails(true)}
        >
          <span>
            {isHindi
              ? "पूरी जानकारी देखें"
              : "View Full Details"}
          </span>

          <span className="details-arrow">
            →
          </span>
        </button>
      </article>

      {/* =====================================================
          FULL DETAILS MODAL
      ===================================================== */}

      {showDetails && (
        <div
          className="crop-details-overlay"
          onMouseDown={(event) => {
            if (
              event.target === event.currentTarget
            ) {
              closeModal();
            }
          }}
        >
          <div
            className="crop-details-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="crop-details-title"
          >
            {/* Modal Header */}
            <div className="crop-modal-header">
              <div className="crop-modal-title-area">
                <div className="crop-modal-icon">
                  🌱
                </div>

                <div>
                  <h2 id="crop-details-title">
                    {cropName}
                  </h2>

                  {localNames && (
                    <p>{localNames}</p>
                  )}

                  <span className="crop-category">
                    {crop?.category || "other"}
                  </span>
                </div>
              </div>

              <button
                type="button"
                className="crop-modal-close"
                onClick={closeModal}
                aria-label={
                  isHindi
                    ? "बंद करें"
                    : "Close"
                }
              >
                ×
              </button>
            </div>

            {/* Modal Body */}
            <div className="crop-modal-body">

              {/* Score */}
              <div className="crop-detail-score-box">
                <div>
                  <small>
                    {isHindi
                      ? "अनुकूलता स्कोर"
                      : "Suitability Score"}
                  </small>

                  <p>
                    {isHindi
                      ? "आपके खेत की परिस्थितियों के आधार पर"
                      : "Based on your farm conditions"}
                  </p>
                </div>

                <strong>
                  {item?.score ?? 0}
                  <span>
                    {isHindi
                      ? " स्कोर"
                      : " Score"}
                  </span>
                </strong>
              </div>

              {/* Recommendation Message */}
              <div className="crop-detail-message">
                <span>✓</span>

                <p>
                  {getRecommendationMessage(
                    item?.score,
                    language
                  )}
                </p>
              </div>

              {/* Why Recommended */}
              {item?.reasons?.length > 0 && (
                <section className="crop-modal-section">
                  <div className="crop-modal-section-title">
                    <span>💡</span>

                    <h3>
                      {isHindi
                        ? "यह फसल क्यों सुझाई गई?"
                        : "Why this crop is recommended"}
                    </h3>
                  </div>

                  <div className="modal-reason-list">
                    {item.reasons.map(
                      (reason, reasonIndex) => (
                        <div
                          className="modal-reason"
                          key={`${reason.type}-${reasonIndex}`}
                        >
                          <div className="modal-reason-check">
                            ✓
                          </div>

                          <div className="modal-reason-content">
                            <p>
                              {isHindi
                                ? getRecommendationReasonLabel(
                                    reason,
                                    language
                                  )
                                : reason.message}
                            </p>
                          </div>

                          <strong>
                            +{reason.points}
                          </strong>
                        </div>
                      )
                    )}
                  </div>
                </section>
              )}

              {/* Crop Information */}
              <section className="crop-modal-section">
                <div className="crop-modal-section-title">
                  <span>📋</span>

                  <h3>
                    {isHindi
                      ? "फसल की जानकारी"
                      : "Crop Information"}
                  </h3>
                </div>

                <div className="crop-info-grid">

                  {/* Water */}
                  <div className="crop-info-box">
                    <div className="crop-info-icon">
                      💧
                    </div>

                    <div>
                      <small>
                        {isHindi
                          ? "पानी की आवश्यकता"
                          : "Water Requirement"}
                      </small>

                      <strong>
                        {getWaterRequirementLabel(
                          crop?.waterRequirement,
                          language
                        )}
                      </strong>
                    </div>
                  </div>

                  {/* Duration */}
                  <div className="crop-info-box">
                    <div className="crop-info-icon">
                      📅
                    </div>

                    <div>
                      <small>
                        {isHindi
                          ? "फसल अवधि"
                          : "Crop Duration"}
                      </small>

                      <strong>
                        {duration}
                      </strong>
                    </div>
                  </div>

                  {/* Yield */}
                  <div className="crop-info-box">
                    <div className="crop-info-icon">
                      🌾
                    </div>

                    <div>
                      <small>
                        {isHindi
                          ? "अनुमानित उत्पादन"
                          : "Expected Yield"}
                      </small>

                      <strong>
                        {yieldInfo}
                      </strong>
                    </div>
                  </div>

                  {/* Sowing */}
                  <div className="crop-info-box">
                    <div className="crop-info-icon">
                      🌱
                    </div>

                    <div>
                      <small>
                        {isHindi
                          ? "बुवाई के महीने"
                          : "Sowing Months"}
                      </small>

                      <strong>
                        {sowingMonths}
                      </strong>
                    </div>
                  </div>
                </div>
              </section>

              {/* Harvest Information */}
              {crop?.harvestInfo && (
                <section className="crop-modal-section">
                  <div className="crop-modal-section-title">
                    <span>🌾</span>

                    <h3>
                      {isHindi
                        ? "कटाई की जानकारी"
                        : "Harvest Information"}
                    </h3>
                  </div>

                  <div className="crop-text-information">
                    <p>
                      {crop.harvestInfo}
                    </p>
                  </div>
                </section>
              )}

              {/* Suitable Soils */}
              {crop?.suitableSoils?.length > 0 && (
                <section className="crop-modal-section">
                  <div className="crop-modal-section-title">
                    <span>🌍</span>

                    <h3>
                      {isHindi
                        ? "उपयुक्त मिट्टी"
                        : "Suitable Soils"}
                    </h3>
                  </div>

                  <div className="crop-tag-list">
                    {crop.suitableSoils.map(
                      (soil, soilIndex) => (
                        <span key={soilIndex}>
                          {soil}
                        </span>
                      )
                    )}
                  </div>
                </section>
              )}

              {/* Suitable Regions */}
              {crop?.suitableRegions?.length > 0 && (
                <section className="crop-modal-section">
                  <div className="crop-modal-section-title">
                    <span>📍</span>

                    <h3>
                      {isHindi
                        ? "उपयुक्त क्षेत्र"
                        : "Suitable Regions"}
                    </h3>
                  </div>

                  <div className="crop-tag-list">
                    {crop.suitableRegions.map(
                      (region, regionIndex) => (
                        <span key={regionIndex}>
                          {region}
                        </span>
                      )
                    )}
                  </div>
                </section>
              )}

              {/* Description */}
              {crop?.description && (
                <section className="crop-modal-section">
                  <div className="crop-modal-section-title">
                    <span>ℹ️</span>

                    <h3>
                      {isHindi
                        ? "अतिरिक्त जानकारी"
                        : "Additional Information"}
                    </h3>
                  </div>

                  <div className="crop-text-information">
                    <p>
                      {crop.description}
                    </p>
                  </div>
                </section>
              )}
            </div>

            {/* Modal Footer */}
            <div className="crop-modal-footer">
              <button
                type="button"
                className="crop-modal-close-btn"
                onClick={closeModal}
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

export default RecommendationCard;