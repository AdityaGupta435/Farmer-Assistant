const FarmCropList = ({
  crops,
  language,
}) => {
  const isHindi = language === "hi";

  const getGrowthStageLabel = (stage) => {
    const labels = {
      seed: isHindi ? "बीज" : "Seed",
      germination: isHindi
        ? "अंकुरण"
        : "Germination",
      vegetative: isHindi
        ? "वानस्पतिक अवस्था"
        : "Vegetative",
      flowering: isHindi
        ? "फूल अवस्था"
        : "Flowering",
      fruiting: isHindi
        ? "फल अवस्था"
        : "Fruiting",
      maturity: isHindi
        ? "पकने की अवस्था"
        : "Maturity",
      harvest: isHindi
        ? "कटाई"
        : "Harvest",
    };

    return (
      labels[stage] ||
      (isHindi ? "बीज" : "Seed")
    );
  };

  const getStatusLabel = (status) => {
    const labels = {
      planned: isHindi
        ? "योजना"
        : "Planned",
      growing: isHindi
        ? "उग रही है"
        : "Growing",
      harvested: isHindi
        ? "कटाई हो चुकी"
        : "Harvested",
      failed: isHindi
        ? "फसल खराब"
        : "Failed",
    };

    return (
      labels[status] ||
      (isHindi ? "उग रही है" : "Growing")
    );
  };

  const getStatusClass = (status) => {
    return `crop-status crop-status-${
      status || "growing"
    }`;
  };

  const getCropAge = (sowingDate) => {
    if (!sowingDate) {
      return null;
    }

    const sowing = new Date(
      sowingDate
    );

    const today = new Date();

    if (
      Number.isNaN(
        sowing.getTime()
      )
    ) {
      return null;
    }

    const difference =
      today.getTime() -
      sowing.getTime();

    const days = Math.max(
      0,
      Math.floor(
        difference /
          (1000 * 60 * 60 * 24)
      )
    );

    return days;
  };

  return (
    <div className="farm-crops">
      <div className="farm-crops-header">
        <h4>
          🌱{" "}
          {isHindi
            ? "इस खेत की फसलें"
            : "Crops in this farm"}
        </h4>

        {crops?.length > 0 && (
          <span className="farm-crop-count">
            {crops.length}
          </span>
        )}
      </div>

      {crops?.length > 0 ? (
        <div className="crop-list">
          {crops.map((farmCrop) => {
            const cropAge =
              getCropAge(
                farmCrop.sowingDate
              );

            return (
              <article
                className="crop-item"
                key={farmCrop._id}
              >
                <div className="crop-item-top">
                  <div className="crop-item-main">
                    <div
                      className="crop-item-icon"
                      aria-hidden="true"
                    >
                      🌱
                    </div>

                    <div>
                      <strong>
                        {farmCrop.crop?.name ||
                          (isHindi
                            ? "अज्ञात फसल"
                            : "Unknown Crop")}
                      </strong>

                      <small>
                        {farmCrop.crop
                          ?.category || ""}
                      </small>
                    </div>
                  </div>

                  <span
                    className={getStatusClass(
                      farmCrop.status
                    )}
                  >
                    {getStatusLabel(
                      farmCrop.status
                    )}
                  </span>
                </div>

                <div className="crop-meta">
                  <div className="crop-meta-item">
                    <span
                      aria-hidden="true"
                    >
                      🌾
                    </span>

                    <div>
                      <small>
                        {isHindi
                          ? "विकास अवस्था"
                          : "Growth Stage"}
                      </small>

                      <strong>
                        {getGrowthStageLabel(
                          farmCrop.growthStage
                        )}
                      </strong>
                    </div>
                  </div>

                  <div className="crop-meta-item">
                    <span
                      aria-hidden="true"
                    >
                      📅
                    </span>

                    <div>
                      <small>
                        {isHindi
                          ? "बुवाई"
                          : "Sowing"}
                      </small>

                      <strong>
                        {farmCrop.sowingDate
                          ? new Date(
                              farmCrop.sowingDate
                            ).toLocaleDateString(
                              "en-IN"
                            )
                          : "N/A"}
                      </strong>
                    </div>
                  </div>

                  {cropAge !== null && (
                    <div className="crop-meta-item">
                      <span
                        aria-hidden="true"
                      >
                        ⏱️
                      </span>

                      <div>
                        <small>
                          {isHindi
                            ? "फसल की उम्र"
                            : "Crop Age"}
                        </small>

                        <strong>
                          {cropAge}{" "}
                          {isHindi
                            ? "दिन"
                            : cropAge === 1
                            ? "day"
                            : "days"}
                        </strong>
                      </div>
                    </div>
                  )}
                </div>

                {farmCrop.area?.value && (
                  <div className="crop-area">
                    <span aria-hidden="true">
                      📐
                    </span>

                    <span>
                      {isHindi
                        ? "फसल क्षेत्र"
                        : "Crop Area"}
                    </span>

                    <strong>
                      {
                        farmCrop.area
                          .value
                      }{" "}
                      {
                        farmCrop.area
                          .unit ===
                        "hectare"
                          ? isHindi
                            ? "हेक्टेयर"
                            : "hectare"
                          : isHindi
                          ? "एकड़"
                          : "acre"
                      }
                    </strong>
                  </div>
                )}

                {farmCrop.notes && (
                  <div className="crop-notes">
                    <span aria-hidden="true">
                      📝
                    </span>

                    <p>
                      {farmCrop.notes}
                    </p>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      ) : (
        <div className="no-crop">
          <span
            className="no-crop-icon"
            aria-hidden="true"
          >
            🌱
          </span>

          <strong>
            {isHindi
              ? "इस खेत में अभी कोई फसल दर्ज नहीं है।"
              : "No crop has been added to this farm yet."}
          </strong>

          <small>
            {isHindi
              ? "फसल जोड़ने के बाद उसकी जानकारी यहाँ दिखाई देगी।"
              : "Crop information will appear here after a crop is added."}
          </small>
        </div>
      )}
    </div>
  );
};

export default FarmCropList;