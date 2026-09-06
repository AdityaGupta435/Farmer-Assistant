import "./FarmingAdvice.css";
const FarmingAdvice = ({ weather }) => {
  if (!weather?.advisory?.advisories?.length) {
    return null;
  }

  return (
    <section className="dashboard-section advisory-section">
      <div className="section-title">
        <h2>🌱 आज की खेती सलाह</h2>

        <p>
          मौसम की स्थिति के आधार पर आपके लिए उपयोगी सुझाव
        </p>
      </div>

      <div className="advisory-list">
        {weather.advisory.advisories.map((advisory, index) => (
          <article
            className={`advisory-card advisory-${advisory.priority}`}
            key={`${advisory.type}-${index}`}
          >
            <div className="advisory-icon">
              {advisory.icon}
            </div>

            <div className="advisory-content">
              <div className="advisory-header">
                <h3>{advisory.title}</h3>

                <span className="advisory-priority">
                  {advisory.priority === "high"
                    ? "महत्वपूर्ण"
                    : advisory.priority === "medium"
                      ? "ध्यान दें"
                      : "सामान्य"}
                </span>
              </div>

              <p>{advisory.message}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default FarmingAdvice;