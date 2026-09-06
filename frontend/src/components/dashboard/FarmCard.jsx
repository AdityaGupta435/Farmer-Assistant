import FarmCropList from "./FarmCropList";

const FarmCard = ({
  farm,
  crops,
  selectedFarm,
  setSelectedFarm,
  language,
  t,
}) => {
  const isSelected =
    selectedFarm?._id === farm._id;

  return (
    <article
      className={`farm-card ${
        isSelected
          ? "selected-farm"
          : ""
      }`}
      key={farm._id}
      onClick={() => setSelectedFarm(farm)}
    >
      {/* Farm Header */}

      <div className="farm-card-header">
        <div className="farm-title">
          <span>🌾</span>

          <div>
            <h3>{farm.farmName}</h3>

            <p>
              {farm.area?.value}{" "}
              {farm.area?.unit === "acre"
                ? t("acre")
                : t("hectare")}
            </p>
          </div>
        </div>
      </div>

      {/* Farm Details */}

      <div className="farm-details">
        <div>
          <span>🪨</span>

          <div>
            <small>
              {t("soil")}
            </small>

            <strong>
              {farm.soilType
                ? t(
                    `soilTypes.${farm.soilType}`
                  )
                : t(
                    "informationNotAvailable"
                  )}
            </strong>
          </div>
        </div>

        <div>
          <span>💧</span>

          <div>
            <small>
              {t("waterSource")}
            </small>

            <strong>
              {farm.waterSource
                ? t(
                    `waterSources.${farm.waterSource}`
                  )
                : t(
                    "informationNotAvailable"
                  )}
            </strong>
          </div>
        </div>
      </div>

      {/* Crops */}

      <FarmCropList
        crops={crops}
        language={language}
      />
    </article>
  );
};

export default FarmCard;