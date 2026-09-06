import "./FarmSummary.css";
const FarmSummary = ({ dashboard, t }) => {
  if (!dashboard?.summary) {
    return null;
  }

  return (
    <section className="summary-section">
      <div className="summary-card">
        <div className="summary-icon">🌱</div>

        <div>
          <p>{t("totalFarms")}</p>

          <strong>
            {dashboard.summary.totalFarms}
          </strong>
        </div>
      </div>

      <div className="summary-card">
        <div className="summary-icon">📐</div>

        <div>
          <p>{t("totalLand")}</p>

          <strong>
            {dashboard.summary.totalArea}
          </strong>

          <span>
            {" "}
            {dashboard.summary.areaUnit === "acre"
              ? t("acre")
              : t("hectare")}
          </span>
        </div>
      </div>
    </section>
  );
};

export default FarmSummary;