import { useState } from "react";
import { useRef } from "react";
import "./FertilizerAdvice.css";

function FertilizerAdvice({
  language,
  recommendations = [],
  loading,
  error,
}) {
  const isHindi = language === "hi";

  const [selectedFertilizer, setSelectedFertilizer] = useState(null);

  const fertilizerSliderRef = useRef(null);

const scrollFertilizers = (direction) => {
  if (!fertilizerSliderRef.current) return;

  const slider = fertilizerSliderRef.current;

  const card = slider.querySelector(".fertilizer-card");

  if (!card) return;

  const cardWidth = card.offsetWidth + 16;

  slider.scrollBy({
    left: direction === "next" ? cardWidth : -cardWidth,
    behavior: "smooth",
  });
};

const handleViewFullDetails = (item) => {
  if (!item) return;

  setSelectedFertilizer(item);
};

  if (loading) {
    return (
      <section className="dashboard-section fertilizer-section">
        <div className="fertilizer-section-header">
          <div>
            <h2>
              🧪{" "}
              {isHindi ? "उर्वरक की सलाह" : "Fertilizer Advice"}
            </h2>

            <p>
              {isHindi
                ? "आपकी फसल और मिट्टी के आधार पर"
                : "Based on your crop and soil"}
            </p>
          </div>
        </div>

        <div className="fertilizer-status">
          🧪{" "}
          {isHindi
            ? "उपयुक्त उर्वरक खोजे जा रहे हैं..."
            : "Finding suitable fertilizers..."}
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="dashboard-section fertilizer-section">
        <div className="fertilizer-section-header">
          <div>
            <h2>
              🧪{" "}
              {isHindi
                ? "उर्वरक की सलाह"
                : "Fertilizer Advice"}
            </h2>
          </div>
        </div>

        <div className="fertilizer-error">
          {error}
        </div>
      </section>
    );
  }

  const visibleRecommendations = recommendations.slice(0, 3);

  const remainingCount =
    Math.max(recommendations.length - 3, 0);

  return (
    <>
      <section className="dashboard-section fertilizer-section">

        {/* Header */}
        <div className="fertilizer-section-header">

          <div>
            <h2>
              🧪{" "}
              {isHindi
                ? "उर्वरक की सलाह"
                : "Fertilizer Advice"}
            </h2>

            <p>
              {isHindi
                ? "आपकी फसल और मिट्टी के आधार पर सुझाए गए उर्वरक"
                : "Suitable fertilizers based on your crop and soil"}
            </p>
          </div>

          {recommendations.length > 0 && (
            <span className="fertilizer-count">
              {recommendations.length}{" "}
              {isHindi
                ? "सुझाव"
                : "Recommendations"}
            </span>
          )}

        </div>

        {/* No Recommendations */}
        {recommendations.length === 0 ? (
          <div className="fertilizer-status">
            🌾{" "}
            {isHindi
              ? "इस खेत के लिए अभी कोई उपयुक्त उर्वरक नहीं मिला।"
              : "No suitable fertilizer found for this farm yet."}
          </div>
        ) : (
          <>
            {/* Cards */}
            <div className="fertilizer-carousel-wrapper">

  {/* Left Arrow */}
  {recommendations.length > 3 && (
    <button
      type="button"
      className="fertilizer-carousel-arrow fertilizer-carousel-prev"
      onClick={() => scrollFertilizers("prev")}
      aria-label="Previous fertilizers"
    >
      ‹
    </button>
  )}

  <div
    className="fertilizer-list"
    ref={fertilizerSliderRef}
  >
    {recommendations.map((item) => {
      const fertilizer = item.fertilizer;

      return (
        <article
          className="fertilizer-card"
          key={fertilizer?._id}
        >

          {/* Header */}
          <div className="fertilizer-card-header">

            <div className="fertilizer-title">

              <div className="fertilizer-icon">
                🧪
              </div>

              <div>
                <h3>
                  {fertilizer?.name || "Unknown Fertilizer"}
                </h3>

                <span>
                  {fertilizer?.type || "other"}
                </span>
              </div>

            </div>

            <div className="fertilizer-score">
              <strong>{item.score}</strong>

              <small>
                {isHindi ? "स्कोर" : "Score"}
              </small>
            </div>

          </div>


          {/* Nutrients */}
          <div className="fertilizer-nutrients">

            <div>
              <small>N</small>
              <strong>
                {fertilizer?.nutrients?.nitrogen ?? 0}%
              </strong>
            </div>

            <div>
              <small>P</small>
              <strong>
                {fertilizer?.nutrients?.phosphorus ?? 0}%
              </strong>
            </div>

            <div>
              <small>K</small>
              <strong>
                {fertilizer?.nutrients?.potassium ?? 0}%
              </strong>
            </div>

          </div>


          {/* Dose */}
          <div className="fertilizer-dose">

            <span>⚖️</span>

            <div>

              <small>
                {isHindi
                  ? "अनुशंसित मात्रा"
                  : "Recommended Dose"}
              </small>

              <strong>
                {fertilizer?.recommendedDose?.value ?? "N/A"}{" "}
                {fertilizer?.recommendedDose?.unit || ""}
              </strong>

            </div>

          </div>


          {/* Reasons */}
          {item.reasons?.length > 0 && (
            <div className="fertilizer-reasons">

              <h4>
                💡{" "}
                {isHindi
                  ? "क्यों सुझाया गया?"
                  : "Why recommended?"}
              </h4>

              {item.reasons.map((reason, index) => (
                <div
                  className="fertilizer-reason"
                  key={`${reason.type}-${index}`}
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


          {/* When to Apply */}
          {/* {fertilizer?.applicationTiming && (
            <div className="fertilizer-info">

              <small>
                📅{" "}
                {isHindi
                  ? "कब उपयोग करें"
                  : "When to Apply"}
              </small>

              <p>
                {fertilizer.applicationTiming}
              </p>

            </div>
          )} */}


          {/* Application Method */}
          {/* {fertilizer?.applicationMethod && (
            <div className="fertilizer-info">

              <small>
                🌱{" "}
                {isHindi
                  ? "कैसे उपयोग करें"
                  : "Application Method"}
              </small>

              <p>
                {fertilizer.applicationMethod}
              </p>

            </div>
          )} */}


          {/* Precautions */}
          {/* {fertilizer?.precautions?.length > 0 && (
            <div className="fertilizer-precautions">

              <h4>
                ⚠️{" "}
                {isHindi
                  ? "सावधानियां"
                  : "Precautions"}
              </h4>

              <ul>
                {fertilizer.precautions.map(
                  (precaution, index) => (
                    <li key={index}>
                      {precaution}
                    </li>
                  )
                )}
              </ul>

            </div>
          )} */}


          {/* Description */}
          {/* {fertilizer?.description && (
            <p className="fertilizer-description">
              {fertilizer.description}
            </p>
          )} */}


          {/* Full Details */}
         <button
  type="button"
  className="fertilizer-full-details"
  onClick={() => handleViewFullDetails(item)}
  aria-label={
    isHindi
      ? `${fertilizer?.name || "उर्वरक"} की पूरी जानकारी देखें`
      : `View full details of ${
          fertilizer?.name || "fertilizer"
        }`
  }
>
  {isHindi
    ? "पूरी जानकारी देखें"
    : "View Full Details"}

  <span aria-hidden="true">→</span>
</button>
        </article>
      );
    })}
  </div>


  {/* Right Arrow */}
  {recommendations.length > 3 && (
    <button
      type="button"
      className="fertilizer-carousel-arrow fertilizer-carousel-next"
      onClick={() => scrollFertilizers("next")}
      aria-label="Next fertilizers"
    >
      ›
    </button>
  )}

</div>

            {/* Remaining */}
            {remainingCount > 0 && (
              <div className="fertilizer-more">
                +{remainingCount}{" "}
                {isHindi
                  ? "और उर्वरक सुझाव उपलब्ध हैं"
                  : "more fertilizer recommendations available"}
              </div>
            )}

          </>
        )}

      </section>

      {/* Full Details Modal */}
      {selectedFertilizer && (
  <div
    className="fertilizer-modal-overlay"
    onClick={() => setSelectedFertilizer(null)}
    role="presentation"
  >
    <div
      className="fertilizer-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="fertilizer-modal-title"
      onClick={(event) => event.stopPropagation()}
    >
      {/* Header */}

      <div className="fertilizer-modal-header">
        <div className="fertilizer-modal-title">
          <span className="modal-icon" aria-hidden="true">
            🧪
          </span>

          <div>
            <h2 id="fertilizer-modal-title">
              {selectedFertilizer.fertilizer?.name ||
                (isHindi
                  ? "उर्वरक"
                  : "Fertilizer")}
            </h2>

            <span className="fertilizer-type">
              {selectedFertilizer.fertilizer?.type ||
                "other"}
            </span>
          </div>
        </div>

        <button
          type="button"
          className="modal-close"
          onClick={() =>
            setSelectedFertilizer(null)
          }
          aria-label={
            isHindi
              ? "बंद करें"
              : "Close"
          }
        >
          ×
        </button>
      </div>


      {/* Scrollable Content */}

      <div className="fertilizer-modal-content">

        {/* Score */}

        <div className="modal-score-box">
          <span>
            {isHindi
              ? "सलाह स्कोर"
              : "Recommendation Score"}
          </span>

          <strong>
            {selectedFertilizer.score ?? 0}/100
          </strong>
        </div>


        {/* Nutrients */}

        <div className="modal-section">
          <h3>
            🌱{" "}
            {isHindi
              ? "पोषक तत्व"
              : "Nutrients"}
          </h3>

          <div className="modal-nutrients">

            <div>
              <span>Nitrogen</span>

              <strong>
                {selectedFertilizer.fertilizer
                  ?.nutrients?.nitrogen ?? 0}
                %
              </strong>
            </div>

            <div>
              <span>Phosphorus</span>

              <strong>
                {selectedFertilizer.fertilizer
                  ?.nutrients?.phosphorus ?? 0}
                %
              </strong>
            </div>

            <div>
              <span>Potassium</span>

              <strong>
                {selectedFertilizer.fertilizer
                  ?.nutrients?.potassium ?? 0}
                %
              </strong>
            </div>

          </div>
        </div>


        {/* Recommended Dose */}

        <div className="modal-dose">
          <span aria-hidden="true">
            ⚖️
          </span>

          <div>
            <small>
              {isHindi
                ? "अनुशंसित मात्रा"
                : "Recommended Dose"}
            </small>

            <strong>
              {
                selectedFertilizer.fertilizer
                  ?.recommendedDose?.value ??
                "N/A"
              }{" "}
              {
                selectedFertilizer.fertilizer
                  ?.recommendedDose?.unit ??
                ""
              }
            </strong>
          </div>
        </div>


        {/* Reasons */}

        {selectedFertilizer.reasons?.length > 0 && (
          <div className="modal-section">
            <h3>
              💡{" "}
              {isHindi
                ? "क्यों सुझाया गया?"
                : "Why Recommended?"}
            </h3>

            <div className="modal-reasons">
              {selectedFertilizer.reasons.map(
                (reason, index) => (
                  <div
                    className="modal-reason"
                    key={`${reason.type || "reason"}-${index}`}
                  >
                    <span
                      className="modal-reason-check"
                      aria-hidden="true"
                    >
                      ✓
                    </span>

                    <p>
                      {reason.message}
                    </p>

                    <strong>
                      +{reason.points ?? 0}
                    </strong>
                  </div>
                )
              )}
            </div>
          </div>
        )}


        {/* Application Timing */}

        {selectedFertilizer.fertilizer
          ?.applicationTiming && (
          <div className="modal-info">
            <h3>
              📅{" "}
              {isHindi
                ? "कब उपयोग करें"
                : "When to Apply"}
            </h3>

            <p>
              {
                selectedFertilizer.fertilizer
                  .applicationTiming
              }
            </p>
          </div>
        )}


        {/* Application Method */}

        {selectedFertilizer.fertilizer
          ?.applicationMethod && (
          <div className="modal-info">
            <h3>
              🌱{" "}
              {isHindi
                ? "कैसे उपयोग करें"
                : "Application Method"}
            </h3>

            <p>
              {
                selectedFertilizer.fertilizer
                  .applicationMethod
              }
            </p>
          </div>
        )}


        {/* Precautions */}

        {selectedFertilizer.fertilizer
          ?.precautions?.length > 0 && (
          <div className="modal-precautions">
            <h3>
              ⚠️{" "}
              {isHindi
                ? "सावधानियां"
                : "Precautions"}
            </h3>

            <ul>
              {selectedFertilizer.fertilizer.precautions.map(
                (precaution, index) => (
                  <li key={index}>
                    {precaution}
                  </li>
                )
              )}
            </ul>
          </div>
        )}


        {/* Description */}

        {selectedFertilizer.fertilizer
          ?.description && (
          <div className="modal-info">
            <h3>
              📖{" "}
              {isHindi
                ? "विवरण"
                : "Description"}
            </h3>

            <p>
              {
                selectedFertilizer.fertilizer
                  .description
              }
            </p>
          </div>
        )}

      </div>
    </div>
  </div>
)}
    </>
  );
}

export default FertilizerAdvice;