import { useState } from "react";
import { useNavigate } from "react-router-dom";

import "./Services.css";

const Services = ({ t }) => {
  const navigate = useNavigate();

  const [selectedService, setSelectedService] =
    useState(null);

  const services = [
    {
      id: "crop-advice",
      icon: "🌱",
      title: t("cropAdvice"),
      description: t("cropAdviceDescription"),
      action: "crop",
    },
    {
      id: "fertilizer-advice",
      icon: "🧪",
      title: t("fertilizerAdvice"),
      description: t("fertilizerAdviceDescription"),
      action: "fertilizer",
    },
    {
      id: "irrigation-advice",
      icon: "💧",
      title: t("irrigationAdvice"),
      description: t("irrigationAdviceDescription"),
      action: "irrigation",
    },
    {
      id: "disease-detection",
      icon: "🦠",
      title: t("diseaseDetection"),
      description: t("diseaseDetectionDescription"),
      action: "disease",
    },
    {
      id: "government-schemes",
      icon: "🏛️",
      title: t("governmentSchemes"),
      description: t("governmentSchemesDescription"),
      action: "schemes",
    },
    {
      id: "farming-expenses",
      icon: "💰",
      title: t("farmingExpenses"),
      description: t("farmingExpensesDescription"),
      action: "expenses",
    },
  ];

  const handleServiceClick = (service) => {
  if (service.action === "disease") {
    navigate("/disease-detection");
    return;
  }
   if (service.action === "crop") {
    navigate("/crop-advice");
    return;
  }

  if (service.action === "schemes") {
  navigate("/government-schemes");
  return;
}
if (service.action === "expenses") {
  navigate("/farming-expenses");

  return;
}

  setSelectedService(service);
};

  const handleClose = () => {
    setSelectedService(null);
  };

  const handleGoDashboard = () => {
    setSelectedService(null);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      <section className="dashboard-section services-section">
        <div className="section-title">
          <h2>{t("helpTitle")}</h2>

          <p>{t("helpDescription")}</p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <button
              className="service-card"
              key={service.id}
              type="button"
              onClick={() =>
                handleServiceClick(service)
              }
              aria-label={service.title}
            >
              <span
                className="service-icon"
                aria-hidden="true"
              >
                {service.icon}
              </span>

              <strong>
                {service.title}
              </strong>

              <small>
                {service.description}
              </small>

              <span
                className="service-arrow"
                aria-hidden="true"
              >
                →
              </span>
            </button>
          ))}
        </div>
      </section>

      {selectedService && (
        <div
          className="service-modal-overlay"
          onClick={handleClose}
          role="presentation"
        >
          <div
            className="service-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
            onClick={(event) =>
              event.stopPropagation()
            }
          >
            <div className="service-modal-header">
              <div className="service-modal-title">
                <div
                  className="service-modal-icon"
                  aria-hidden="true"
                >
                  {selectedService.icon}
                </div>

                <div>
                  <h2 id="service-modal-title">
                    {selectedService.title}
                  </h2>

                  <p>
                    {selectedService.description}
                  </p>
                </div>
              </div>

              <button
                type="button"
                className="service-modal-close"
                onClick={handleClose}
                aria-label="Close"
              >
                ×
              </button>
            </div>

            <div className="service-modal-content">
              <div className="service-coming-icon">
                {selectedService.icon}
              </div>

              <h3>
                {selectedService.title}
              </h3>

              <p>
                {selectedService.description}
              </p>

              <div className="service-modal-status">
                <span aria-hidden="true">
                  🚧
                </span>

                <div>
                  <strong>
                    {t("comingSoon") ||
                      "Coming Soon"}
                  </strong>

                  <small>
                    {t("serviceComingSoon") ||
                      "This service will be available in a future module."}
                  </small>
                </div>
              </div>

              <button
                type="button"
                className="service-dashboard-button"
                onClick={handleGoDashboard}
              >
                {t("backToDashboard") ||
                  "Back to Dashboard"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Services;