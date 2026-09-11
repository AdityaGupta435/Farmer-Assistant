import {
  ArrowDown,
  ArrowUpRight,
  CheckCircle2,
  Leaf,
  Mic,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../../../../context/LanguageContext";
import heroImage from "../../../../assets/Gemini_Generated_Image_9vbokd9vbokd9vbo.png";
import "./HeroSection.css";

const HeroSection = () => {
  const navigate = useNavigate();
  const { language } = useLanguage();

  const text =
    language === "hi"
      ? {
          eyebrow: "आपकी खेती के लिए डिजिटल साथी",
          titleOne: "खेती का सही",
          titleTwo: "फैसला, अब आसान।",
          description:
            "फसल, मिट्टी, मौसम, बीमारी और सरकारी योजनाओं की जानकारी — एक ही जगह, सरल भाषा में।",

          primary: "शुरू करें",
          secondary: "जानें कैसे काम करता है",

          offline: "ऑफलाइन भी काम करता है",
          farmers: "भारतीय किसानों के लिए",
          trusted: "विश्वसनीय और उपयोगी",

          assistant: "किसान सहायक",
          smartAdvice: "स्मार्ट सलाह",
          question: "मेरी फसल के लिए आज क्या करना चाहिए?",
          answer:
            "आपकी फसल और मौसम के आधार पर आज सिंचाई की जाँच करना उचित रहेगा।",
          input: "अपना सवाल पूछें...",
          ai: "AI",

          scroll: "नीचे देखें",
        }
      : {
          eyebrow: "Your digital companion for farming",
          titleOne: "Better farming",
          titleTwo: "starts with better decisions.",
          description:
            "Crop, soil, weather, disease and government scheme guidance — all in one simple place, built for farmers.",

          primary: "Get started",
          secondary: "See how it works",

          offline: "Works offline too",
          farmers: "Built for Indian farmers",
          trusted: "Trusted & reliable",

          assistant: "Kisan Sahayak",
          smartAdvice: "Smart advice",
          question: "What should I do for my crop today?",
          answer:
            "Based on your crop and current conditions, checking irrigation today would be a good step.",
          input: "Ask your question...",
          ai: "AI",

          scroll: "Scroll to explore",
        };

  const goToHowItWorks = () => {
    document.getElementById("home-how")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section className="home-hero" id="home-hero">
      {/* Background */}
      <div className="home-hero-media" aria-hidden="true">
        <img src={heroImage} alt="" />
      </div>

      {/* Layered gradients */}
      <div className="home-hero-overlay" aria-hidden="true" />
      <div className="home-hero-bottom-shade" aria-hidden="true" />

      <div className="home-hero-inner">
        {/* LEFT CONTENT */}
        <div className="home-hero-content">
          <div className="home-hero-eyebrow">
            <span className="home-hero-eyebrow-icon">
              <Leaf size={13} strokeWidth={2.5} />
            </span>

            <span>{text.eyebrow}</span>
          </div>

          <h1>
            <span>{text.titleOne}</span>
            <em>{text.titleTwo}</em>
          </h1>

          <p className="home-hero-description">{text.description}</p>

          {/* CTA */}
          <div className="home-hero-actions">
            <button
              type="button"
              className="home-hero-primary"
              onClick={() => navigate("/login")}
            >
              <span>{text.primary}</span>
              <ArrowUpRight size={18} strokeWidth={2.2} />
            </button>

            <button
              type="button"
              className="home-hero-secondary"
              onClick={goToHowItWorks}
            >
              <span className="home-play-icon">
                <ArrowDown size={15} strokeWidth={2.2} />
              </span>

              <span>{text.secondary}</span>
            </button>
          </div>

          {/* Trust points */}
          <div className="home-hero-trust">
            <div className="home-hero-trust-item">
              <span className="home-hero-trust-icon">
                <Leaf size={18} strokeWidth={2} />
              </span>

              <span>{text.offline}</span>
            </div>

            <div className="home-hero-trust-item">
              <span className="home-hero-trust-icon">
                <Users size={18} strokeWidth={2} />
              </span>

              <span>{text.farmers}</span>
            </div>

            <div className="home-hero-trust-item">
              <span className="home-hero-trust-icon">
                <ShieldCheck size={18} strokeWidth={2} />
              </span>

              <span>{text.trusted}</span>
            </div>
          </div>
        </div>

        
        {/* <div className="home-hero-assistant">
          <div className="home-assistant-window">
            Header
            <div className="home-assistant-header">
              <div className="home-assistant-brand">
                <span className="home-assistant-icon">
                  <Sparkles size={17} strokeWidth={2} />
                </span>

                <div>
                  <strong>{text.assistant}</strong>
                  <span>{text.smartAdvice}</span>
                </div>
              </div>

              <div className="home-assistant-ai">
                <span />
                {text.ai}
              </div>
            </div>

            Chat
            <div className="home-assistant-body">
              <div className="home-assistant-message user">
                {text.question}
              </div>

              <div className="home-assistant-message assistant">
                <span className="home-assistant-message-icon">
                  <Leaf size={13} strokeWidth={2.4} />
                </span>

                <span>{text.answer}</span>
              </div>
            </div>

            Input
            <div className="home-assistant-input">
              <span>{text.input}</span>

              <button
                type="button"
                aria-label="Open farmer assistant"
                onClick={() => navigate("/dashboard")}
              >
                <Mic size={16} strokeWidth={2.2} />
              </button>
            </div>

            Bottom strip
            <div className="home-assistant-footer">
              <span>
                <CheckCircle2 size={14} />
                {text.offline}
              </span>

              <span>
                हिन्दी&nbsp; | &nbsp;English
              </span>
            </div>
          </div>
        </div> */}
      </div>

      {/* Scroll */}
      <button
        type="button"
        className="home-hero-scroll"
        onClick={goToHowItWorks}
        aria-label={text.scroll}
      >
        <span className="home-hero-scroll-circle">
          <ArrowDown size={16} />
        </span>

        <span>{text.scroll}</span>
      </button>
    </section>
  );
};

export default HeroSection;