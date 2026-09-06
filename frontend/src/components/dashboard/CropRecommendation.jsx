import { useEffect, useRef, useState } from "react";
import "./CropRecommendation.css";
import RecommendationCard from "./RecommendationCard";

const CropRecommendation = ({
  language,
  cropRecommendations,
  recommendationLoading,
  recommendationError,
  getRecommendationMessage,
  getRecommendationReasonLabel,
  getWaterRequirementLabel,
  getMonthLabel,
}) => {
  const sliderRef = useRef(null);

  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const [selectedCrop, setSelectedCrop] = useState(null);

  const isHindi = language === "hi";

  const updateSliderButtons = () => {
    const slider = sliderRef.current;

    if (!slider) return;

    const maxScroll =
      slider.scrollWidth - slider.clientWidth;

    setCanPrev(slider.scrollLeft > 5);
    setCanNext(slider.scrollLeft < maxScroll - 5);
  };

  useEffect(() => {
    updateSliderButtons();

    const slider = sliderRef.current;

    if (!slider) return;

    slider.addEventListener(
      "scroll",
      updateSliderButtons,
      { passive: true }
    );

    window.addEventListener(
      "resize",
      updateSliderButtons
    );

    return () => {
      slider.removeEventListener(
        "scroll",
        updateSliderButtons
      );

      window.removeEventListener(
        "resize",
        updateSliderButtons
      );
    };
  }, [cropRecommendations]);

  const slide = (direction) => {
    const slider = sliderRef.current;

    if (!slider) return;

    const card =
      slider.querySelector(".recommendation-card");

    if (!card) return;

    const cardWidth = card.getBoundingClientRect().width;

    const gap =
      parseFloat(
        getComputedStyle(slider).columnGap
      ) || 16;

    const amount =
      cardWidth + gap;

    slider.scrollBy({
      left:
        direction === "next"
          ? amount
          : -amount,
      behavior: "smooth",
    });
  };

  const handlePrevious = () => {
    slide("prev");
  };

  const handleNext = () => {
    slide("next");
  };

  return (
    <section className="dashboard-section crop-recommendation-section">

      {/* Header */}

      <div className="crop-recommendation-header">

        <div className="section-title">
          <h2>
            🌱{" "}
            {isHindi
              ? "आपके खेत के लिए सुझाई गई फसलें"
              : "Recommended Crops for Your Farm"}
          </h2>

          <p>
            {isHindi
              ? "आपकी मिट्टी, पानी और क्षेत्र के आधार पर फसल की सलाह"
              : "Crop suggestions based on your soil, water and region"}
          </p>
        </div>

        {cropRecommendations?.length > 0 && (
          <span className="recommendation-count">
            {cropRecommendations.length}{" "}
            {isHindi ? "सुझाव" : "Recommendations"}
          </span>
        )}

      </div>

      {/* Loading */}

      {recommendationLoading && (
        <div className="recommendation-status">
          🌱{" "}
          {isHindi
            ? "आपके खेत के लिए उपयुक्त फसलें खोजी जा रही हैं..."
            : "Finding suitable crops for your farm..."}
        </div>
      )}

      {/* Error */}

      {!recommendationLoading &&
        recommendationError && (
          <div className="recommendation-error">
            {recommendationError}
          </div>
        )}

      {/* Recommendations */}

      {!recommendationLoading &&
        !recommendationError &&
        cropRecommendations?.length > 0 && (

          <div className="crop-slider-wrapper">

            {/* Previous */}

            <button
              type="button"
              className="crop-slider-button crop-slider-prev"
              onClick={handlePrevious}
              disabled={!canPrev}
              aria-label={
                isHindi
                  ? "पिछली फसलें"
                  : "Previous crops"
              }
            >
              ←
            </button>

            {/* Slider */}

            <div
              className="recommendation-slider"
              ref={sliderRef}
            >

              {cropRecommendations.map(
                (item, index) => (
                  <RecommendationCard
                    key={
                      item.crop?._id || index
                    }
                    item={item}
                    index={index}
                    language={language}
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
                    onViewDetails={
                      setSelectedCrop
                    }
                  />
                )
              )}

            </div>

            {/* Next */}

            <button
              type="button"
              className="crop-slider-button crop-slider-next"
              onClick={handleNext}
              disabled={!canNext}
              aria-label={
                isHindi
                  ? "अगली फसलें"
                  : "Next crops"
              }
            >
              →
            </button>

          </div>
        )}

      {/* Empty */}

      {!recommendationLoading &&
        !recommendationError &&
        (!cropRecommendations ||
          cropRecommendations.length === 0) && (

          <div className="recommendation-status">
            🌾{" "}
            {isHindi
              ? "इस खेत के लिए अभी कोई उपयुक्त फसल नहीं मिली।"
              : "No suitable crop found for this farm yet."}
          </div>
        )}

      {/* Full Details Modal */}

      {selectedCrop && (
        <div
          className="crop-details-overlay"
          onClick={() => setSelectedCrop(null)}
        >
          <div
            className="crop-details-modal"
            onClick={(event) =>
              event.stopPropagation()
            }
          >

            <div className="crop-details-modal-header">

              <div>
                <span className="crop-details-icon">
                  🌱
                </span>

                <div>
                  <h2>
                    {selectedCrop.crop?.name ||
                      "Unknown Crop"}
                  </h2>

                  {selectedCrop.crop?.localNames
                    ?.length > 0 && (
                    <p>
                      {selectedCrop.crop.localNames.join(
                        " • "
                      )}
                    </p>
                  )}
                </div>
              </div>

              <button
                type="button"
                className="crop-details-close"
                onClick={() =>
                  setSelectedCrop(null)
                }
                aria-label="Close"
              >
                ×
              </button>

            </div>

            <div className="crop-details-content">

              {/* Score */}

              <div className="crop-full-score">
                <span>
                  {isHindi
                    ? "Recommendation Score"
                    : "Recommendation Score"}
                </span>

                <strong>
                  {selectedCrop.score}
                </strong>
              </div>

              {/* Basic information */}

              <div className="crop-full-grid">

                <div>
                  <small>
                    {isHindi
                      ? "श्रेणी"
                      : "Category"}
                  </small>

                  <strong>
                    {selectedCrop.crop?.category ||
                      "N/A"}
                  </strong>
                </div>

                <div>
                  <small>
                    {isHindi
                      ? "पानी की आवश्यकता"
                      : "Water Requirement"}
                  </small>

                  <strong>
                    {getWaterRequirementLabel(
                      selectedCrop.crop
                        ?.waterRequirement,
                      language
                    )}
                  </strong>
                </div>

                <div>
                  <small>
                    {isHindi
                      ? "फसल अवधि"
                      : "Crop Duration"}
                  </small>

                  <strong>
                    {selectedCrop.crop
                      ?.durationDays?.min != null &&
                    selectedCrop.crop
                      ?.durationDays?.max != null
                      ? `${selectedCrop.crop.durationDays.min}-${selectedCrop.crop.durationDays.max} days`
                      : "N/A"}
                  </strong>
                </div>

                <div>
                  <small>
                    {isHindi
                      ? "अनुमानित उत्पादन"
                      : "Expected Yield"}
                  </small>

                  <strong>
                    {selectedCrop.crop
                      ?.expectedYield?.min != null &&
                    selectedCrop.crop
                      ?.expectedYield?.max != null
                      ? `${selectedCrop.crop.expectedYield.min} - ${selectedCrop.crop.expectedYield.max} ${selectedCrop.crop.expectedYield.unit || ""}`
                      : "N/A"}
                  </strong>
                </div>

              </div>

              {/* Sowing months */}

              {selectedCrop.crop?.sowingMonths
                ?.length > 0 && (
                <div className="crop-full-section">

                  <h3>
                    🌱{" "}
                    {isHindi
                      ? "बुवाई के महीने"
                      : "Sowing Months"}
                  </h3>

                  <p>
                    {selectedCrop.crop.sowingMonths
                      .map((month) =>
                        getMonthLabel(
                          month,
                          language
                        )
                      )
                      .join(", ")}
                  </p>

                </div>
              )}

              {/* Suitable soils */}

              {selectedCrop.crop?.suitableSoils
                ?.length > 0 && (
                <div className="crop-full-section">

                  <h3>
                    🌍{" "}
                    {isHindi
                      ? "उपयुक्त मिट्टी"
                      : "Suitable Soils"}
                  </h3>

                  <div className="crop-tags">
                    {selectedCrop.crop.suitableSoils.map(
                      (soil, index) => (
                        <span key={index}>
                          {soil}
                        </span>
                      )
                    )}
                  </div>

                </div>
              )}

              {/* Suitable regions */}

              {selectedCrop.crop?.suitableRegions
                ?.length > 0 && (
                <div className="crop-full-section">

                  <h3>
                    📍{" "}
                    {isHindi
                      ? "उपयुक्त क्षेत्र"
                      : "Suitable Regions"}
                  </h3>

                  <div className="crop-tags">
                    {selectedCrop.crop.suitableRegions.map(
                      (region, index) => (
                        <span key={index}>
                          {region}
                        </span>
                      )
                    )}
                  </div>

                </div>
              )}

              {/* Harvest */}

              {selectedCrop.crop
                ?.harvestInfo && (
                <div className="crop-full-section">

                  <h3>
                    🌾{" "}
                    {isHindi
                      ? "कटाई की जानकारी"
                      : "Harvest Information"}
                  </h3>

                  <p>
                    {selectedCrop.crop.harvestInfo}
                  </p>

                </div>
              )}

            </div>

          </div>
        </div>
      )}

    </section>
  );
};

export default CropRecommendation;