import { useState } from "react";

import "./AssistantCard.css";

const AssistantCard = ({ t }) => {
  const [open, setOpen] = useState(false);

  const isHindi =
    t("ask") === "पूछें";

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <>
      <section className="assistant-card">
        <div
          className="assistant-icon"
          aria-hidden="true"
        >
          🤖
        </div>

        <div className="assistant-content">
          <h2>
            {t("askAssistant")}
          </h2>

          <p>
            {t("askAssistantDescription")}
          </p>
        </div>

        <button
          className="assistant-button"
          type="button"
          onClick={handleOpen}
        >
          {t("ask")}
          <span aria-hidden="true">
            →
          </span>
        </button>
      </section>

      {open && (
        <div
          className="assistant-modal-overlay"
          onClick={handleClose}
          role="presentation"
        >
          <div
            className="assistant-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="assistant-modal-title"
            onClick={(event) =>
              event.stopPropagation()
            }
          >
            <div className="assistant-modal-header">
              <div className="assistant-modal-title">
                <div
                  className="assistant-modal-icon"
                  aria-hidden="true"
                >
                  🤖
                </div>

                <div>
                  <h2 id="assistant-modal-title">
                    {t("askAssistant")}
                  </h2>

                  <p>
                    {t(
                      "askAssistantDescription"
                    )}
                  </p>
                </div>
              </div>

              <button
                type="button"
                className="assistant-modal-close"
                onClick={handleClose}
                aria-label={
                  isHindi
                    ? "बंद करें"
                    : "Close"
                }
              >
                ×
              </button>
            </div>

            <div className="assistant-modal-content">
              <div
                className="assistant-coming-icon"
                aria-hidden="true"
              >
                🌾
              </div>

              <h3>
                {isHindi
                  ? "किसान सहायक"
                  : "Farmer Assistant"}
              </h3>

              <p>
                {isHindi
                  ? "आप खेती से जुड़े सवाल यहाँ पूछ सकेंगे।"
                  : "You will be able to ask farming-related questions here."}
              </p>

              <div className="assistant-status">
                <span aria-hidden="true">
                  🚧
                </span>

                <div>
                  <strong>
                    {isHindi
                      ? "चैटबॉट मॉड्यूल जल्द उपलब्ध होगा"
                      : "Chatbot module coming soon"}
                  </strong>

                  <small>
                    {isHindi
                      ? "ऑनलाइन और ऑफलाइन दोनों मोड के लिए इसे अगले module में जोड़ा जाएगा।"
                      : "It will support both online and offline modes in the upcoming module."}
                  </small>
                </div>
              </div>

              <button
                type="button"
                className="assistant-close-button"
                onClick={handleClose}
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

export default AssistantCard;