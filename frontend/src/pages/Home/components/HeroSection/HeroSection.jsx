import {
  ArrowDown,
  ArrowUpRight,
  CheckCircle2,
  Leaf,
  Mic,
  ShieldCheck,
  Sparkles,
  Sprout,
  Users,
  SunMedium,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../../../../context/LanguageContext";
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
            "फसल, मिट्टी, मौसम, बीमारी और सरकारी योजनाओं की सटीक जानकारी — एक ही जगह, सरल हिंदी में। इंटरनेट के बिना भी उपलब्ध।",

          primary: "शुरू करें",
          secondary: "जानें कैसे काम करता है",

          offline: "बिना इंटरनेट भी तैयार",
          farmers: "भारतीय किसानों के लिए",
          trusted: "विश्वसनीय और उपयोगी",

          assistant: "किसान AI सहायक",
          smartAdvice: "स्मार्ट सलाह",
          question: "मेरी फसल के लिए आज क्या करना चाहिए?",
          answer:
            "आज धूप अच्छी है। मिट्टी की नमी जाँचकर शाम 4 बजे के बाद हल्की सिंचाई करना सबसे बेहतर रहेगा।",
          input: "अपना सवाल पूछें या बोलें...",
          ai: "AI Active",

          todayHighlight: "आज का सुझाव",
          cropTag: "गेहूँ / खरीफ",
          scroll: "नीचे देखें",
        }
      : {
          eyebrow: "Your intelligent farming companion",
          titleOne: "Better farming",
          titleTwo: "starts with better decisions.",
          description:
            "Crop, soil, weather, disease diagnosis and government scheme guidance — all in one simple place, built for farmers. Works seamlessly offline.",

          primary: "Get started",
          secondary: "See how it works",

          offline: "Works 100% offline",
          farmers: "Built for Indian farmers",
          trusted: "Trusted & reliable",

          assistant: "Kisan AI Assistant",
          smartAdvice: "Personalized Advice",
          question: "What should I do for my crop today?",
          answer:
            "Conditions are sunny today. Check soil moisture and schedule a light irrigation after 4 PM for optimal absorption.",
          input: "Ask your question or speak...",
          ai: "AI Active",

          todayHighlight: "Today's Insight",
          cropTag: "Wheat / Rabi",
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
      {/* Light atmospheric background layers */}
      <div className="home-hero-bg-pattern" aria-hidden="true" />
      <div className="home-hero-sun-glow" aria-hidden="true" />

      <div className="home-hero-inner">
        {/* LEFT CONTENT */}
        <div className="home-hero-content">
          <div className="home-hero-eyebrow">
            <span className="home-hero-eyebrow-icon">
              <Sprout size={14} strokeWidth={2.5} />
            </span>
            <span>{text.eyebrow}</span>
          </div>

          <h1>
            <span className="hero-title-main">{text.titleOne}</span>
            <em className="hero-title-accent">{text.titleTwo}</em>
          </h1>

          <p className="home-hero-description">{text.description}</p>

          {/* CTA Buttons */}
          <div className="home-hero-actions">
            <button
              type="button"
              className="home-hero-primary"
              onClick={() => navigate("/login")}
            >
              <span>{text.primary}</span>
              <ArrowUpRight size={18} strokeWidth={2.4} />
            </button>

            <button
              type="button"
              className="home-hero-secondary"
              onClick={goToHowItWorks}
            >
              <span className="home-hero-secondary-icon">
                <ArrowDown size={15} strokeWidth={2.2} />
              </span>
              <span>{text.secondary}</span>
            </button>
          </div>

          {/* Trust badges */}
          <div className="home-hero-trust">
            <div className="home-hero-trust-item">
              <span className="home-hero-trust-icon">
                <Leaf size={16} strokeWidth={2.2} />
              </span>
              <span>{text.offline}</span>
            </div>

            <div className="home-hero-trust-item">
              <span className="home-hero-trust-icon">
                <Users size={16} strokeWidth={2.2} />
              </span>
              <span>{text.farmers}</span>
            </div>

            <div className="home-hero-trust-item">
              <span className="home-hero-trust-icon">
                <ShieldCheck size={16} strokeWidth={2.2} />
              </span>
              <span>{text.trusted}</span>
            </div>
          </div>
        </div>

        {/* RIGHT INTERACTIVE ASSISTANT CARD */}
        <div className="home-hero-assistant">
          <div className="home-assistant-window">
            {/* Header */}
            <div className="home-assistant-header">
              <div className="home-assistant-brand">
                <span className="home-assistant-icon">
                  <Sparkles size={18} strokeWidth={2} />
                </span>
                <div>
                  <strong>{text.assistant}</strong>
                  <span>{text.smartAdvice}</span>
                </div>
              </div>

              <div className="home-assistant-status">
                <span className="status-pulse" />
                <span>{text.ai}</span>
              </div>
            </div>

            {/* Simulated Live Chat */}
            <div className="home-assistant-body">
              <div className="assistant-context-pill">
                <SunMedium size={13} />
                <span>{text.todayHighlight} • {text.cropTag}</span>
              </div>

              <div className="home-assistant-message user">
                <p>{text.question}</p>
                <span className="message-time">10:14 AM</span>
              </div>

              <div className="home-assistant-message assistant">
                <span className="home-assistant-message-icon">🌾</span>
                <div className="message-content">
                  <p>{text.answer}</p>
                  <span className="message-time">10:14 AM</span>
                </div>
              </div>
            </div>

            {/* Quick Action Input Simulation */}
            <div className="home-assistant-input" onClick={() => navigate("/chatbot")}>
              <span>{text.input}</span>
              <button
                type="button"
                aria-label="Open voice assistant"
                onClick={(e) => {
                  e.stopPropagation();
                  navigate("/chatbot");
                }}
              >
                <Mic size={16} strokeWidth={2.2} />
              </button>
            </div>

            {/* Bottom feature pill */}
            <div className="home-assistant-footer">
              <span className="footer-pill-item">
                <CheckCircle2 size={14} />
                {text.offline}
              </span>
              <span className="footer-lang-tag">
                हिन्दी • English
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        type="button"
        className="home-hero-scroll"
        onClick={goToHowItWorks}
        aria-label={text.scroll}
      >
        <span className="home-hero-scroll-circle">
          <ArrowDown size={15} />
        </span>
        <span>{text.scroll}</span>
      </button>
    </section>
  );
};

export default HeroSection;