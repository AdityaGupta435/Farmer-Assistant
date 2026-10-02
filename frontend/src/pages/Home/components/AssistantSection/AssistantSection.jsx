import {
  ArrowUpRight,
  Camera,
  Check,
  Leaf,
  Mic,
  Send,
  Sparkles,
  Volume2,
} from "lucide-react";

import { useLanguage } from "../../../../context/LanguageContext";
import "./AssistantSection.css";

const AssistantSection = () => {
  const { language } = useLanguage();

  const text =
    language === "hi"
      ? {
          eyebrow: "किसान सहायक",
          title: "आपकी खेती के लिए",
          accent: "एक समझदार साथी।",
          description:
            "फसल, मिट्टी, मौसम, बीमारी और सरकारी योजनाओं के बारे में आसान भाषा में सलाह पाएं। टेक्स्ट से पूछें, बोलकर पूछें या फसल की फोटो भेजें।",
          assistant: "किसान सहायक",
          available: "अभी उपलब्ध",
          question: "मेरी फसल के पत्ते पीले हो रहे हैं।",
          answer:
            "सबसे पहले मिट्टी की नमी और सिंचाई जांचें। अधिक पानी या पोषक तत्वों की कमी भी इसका कारण हो सकती है।",
          listen: "सुनें",
          placeholder: "अपना सवाल पूछें...",
          voice: "आवाज़",
          photo: "फोटो",
          cta: "सहायक आज़माएं",
          offline: "इंटरनेट न होने पर भी काम करता है",
          points: [
            "आसान हिंदी में सलाह",
            "आवाज़ से सवाल",
            "फसल की फोटो से मदद",
          ],
        }
      : {
          eyebrow: "KISAN SAHAYAK",
          title: "A smarter companion",
          accent: "for your farm.",
          description:
            "Get simple guidance about crops, soil, weather, diseases and government schemes. Ask by text, speak your question or send a crop photo.",
          assistant: "Kisan Sahayak",
          available: "Available now",
          question: "My crop leaves are turning yellow.",
          answer:
            "First check soil moisture and irrigation. Excess water or nutrient deficiency can also cause yellowing.",
          listen: "Listen",
          placeholder: "Ask your farming question...",
          voice: "Voice",
          photo: "Photo",
          cta: "Try the assistant",
          offline: "Works even without internet",
          points: [
            "Simple farmer-friendly advice",
            "Ask with your voice",
            "Get help from crop photos",
          ],
        };

  return (
    <section className="assistant-section" id="home-assistant">
      <div className="assistant-wrapper">

        {/* LEFT CONTENT */}
        <div className="assistant-content">

          <div className="assistant-eyebrow">
            <span />
            {text.eyebrow}
          </div>

          <h2>
            {text.title}
            <em>{text.accent}</em>
          </h2>

          <p className="assistant-description">
            {text.description}
          </p>

          <div className="assistant-points">
            {text.points.map((point) => (
              <div className="assistant-point" key={point}>
                <span>
                  <Check size={13} />
                </span>
                {point}
              </div>
            ))}
          </div>

          <a href="/login" className="assistant-cta">
            {text.cta}
            <ArrowUpRight size={17} />
          </a>

          <div className="assistant-offline">
            <span className="assistant-offline-icon">
              <Leaf size={14} />
            </span>

            {text.offline}
          </div>
        </div>

        {/* RIGHT VISUAL */}
        <div className="assistant-visual">

          <div className="assistant-image">
            <img
              src="https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&w=1200&q=85"
              alt="Farmer inspecting healthy crops in sunlit field"
              loading="lazy"
            />

            <div className="assistant-image-gradient" />

            <div className="assistant-image-label">
              <Leaf size={15} />
              <span>SMART FARMING</span>
            </div>
          </div>

          {/* FLOATING ASSISTANT */}
          <div className="assistant-floating">

            <div className="assistant-floating-header">
              <div className="assistant-profile">

                <div className="assistant-avatar">
                  <Leaf size={18} />
                </div>

                <div>
                  <strong>{text.assistant}</strong>

                  <span>
                    <i />
                    {text.available}
                  </span>
                </div>
              </div>

              <div className="assistant-ai">
                <Sparkles size={14} />
              </div>
            </div>

            <div className="assistant-message user-message">
              {text.question}
            </div>

            <div className="assistant-message bot-message">

              <div className="bot-icon">
                <Leaf size={13} />
              </div>

              <div className="bot-message-content">
                <p>{text.answer}</p>

                <button type="button">
                  <Volume2 size={13} />
                  {text.listen}
                </button>
              </div>
            </div>

            <div className="assistant-input">

              <span>{text.placeholder}</span>

              <button type="button">
                <Mic size={15} />
              </button>

              <button
                type="button"
                className="assistant-send"
              >
                <Send size={14} />
              </button>
            </div>

            <div className="assistant-tools">

              <button type="button">
                <Mic size={13} />
                {text.voice}
              </button>

              <button type="button">
                <Camera size={13} />
                {text.photo}
              </button>

              <span>
                <i />
                AI Assistant
              </span>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AssistantSection;