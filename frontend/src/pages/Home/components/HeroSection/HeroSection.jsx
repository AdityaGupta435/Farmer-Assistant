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
  TrendingUp,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../../../../context/LanguageContext";
import "./HeroSection.css";

const FARMER_AVATARS = [
  "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&h=120&q=80",
  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=120&h=120&q=80",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80",
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80",
];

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
            "फसल, मिट्टी, मौसम, बीमारी और सरकारी योजनाओं की सटीक जानकारी — एक ही जगह, सरल हिंदी में। बिना इंटरनेट भी 100% चालू।",

          primary: "शुरू करें",
          secondary: "जानें कैसे काम करता है",

          offline: "बिना इंटरनेट भी तैयार",
          farmers: "भारतीय किसानों के लिए",
          trusted: "विश्वसनीय और उपयोगी",
          socialProof: "10,000+ किसान जुड़े हुए हैं",

          assistant: "किसान AI सहायक",
          smartAdvice: "स्मार्ट सलाह",
          question: "मेरी फसल के लिए आज क्या करना चाहिए?",
          answer:
            "आज धूप खिली है। मिट्टी की नमी जाँचकर शाम 4 बजे के बाद हल्की सिंचाई करना सबसे बेहतर रहेगा।",
          input: "अपना सवाल पूछें या बोलें...",
          ai: "AI Active",

          todayHighlight: "आज का सुझाव",
          cropTag: "गेहूँ • रबी सीजन",
          weatherPill: "🌤️ 28°C धूप",
          growthRate: "+18% बेहतर उपज",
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
          socialProof: "Trusted by 10,000+ farmers",

          assistant: "Kisan AI Assistant",
          smartAdvice: "Personalized Advice",
          question: "What should I do for my crop today?",
          answer:
            "Conditions are sunny today. Check soil moisture and schedule a light irrigation after 4 PM for optimal absorption.",
          input: "Ask your question or speak...",
          ai: "AI Active",

          todayHighlight: "Today's Insight",
          cropTag: "Wheat • Rabi Season",
          weatherPill: "🌤️ 28°C Sunny",
          growthRate: "+18% Yield boost",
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

          {/* Farmer Avatars Social Proof */}
          <div className="hero-social-proof">
            <div className="hero-avatar-group">
              {FARMER_AVATARS.map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt="Farmer profile"
                  className="hero-avatar-img"
                  loading="lazy"
                />
              ))}
            </div>
            <div className="hero-social-text">
              <strong>{text.socialProof}</strong>
              <span>50+ जिलों में सक्रिय</span>
            </div>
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

        {/* RIGHT HERO COMPOSITE SHOWCASE (IMAGE + FLOATING AI CARD) */}
        <div className="home-hero-showcase">
          {/* Main Sunlit Farmer Image Card */}
          <div className="hero-photo-card">
            <img
              src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=900&q=85"
              alt="Indian farmer inspecting thriving wheat crop in golden sunlight"
              className="hero-main-photo"
              loading="eager"
            />
            <div className="hero-photo-overlay" />

            {/* Top Floating Badge on Image */}
            <div className="hero-float-badge hero-float-weather">
              <SunMedium size={15} className="float-icon-gold" />
              <span>{text.weatherPill}</span>
            </div>

            {/* Bottom Floating Metric on Image */}
            <div className="hero-float-badge hero-float-yield">
              <TrendingUp size={15} className="float-icon-green" />
              <span>{text.growthRate}</span>
            </div>
          </div>

          {/* Layered Floating AI Assistant Card */}
          <div className="home-assistant-window hero-assistant-layered">
            {/* Header */}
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

              <div className="home-assistant-status">
                <span className="status-pulse" />
                <span>{text.ai}</span>
              </div>
            </div>

            {/* Simulated Live Chat */}
            <div className="home-assistant-body">
              <div className="assistant-context-pill">
                <Sprout size={13} />
                <span>{text.todayHighlight} • {text.cropTag}</span>
              </div>

              <div className="home-assistant-message assistant">
                <span className="home-assistant-message-icon">🌾</span>
                <div className="message-content">
                  <p>{text.answer}</p>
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
                <Mic size={15} strokeWidth={2.2} />
              </button>
            </div>

            {/* Bottom feature pill */}
            <div className="home-assistant-footer">
              <span className="footer-pill-item">
                <CheckCircle2 size={13} />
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