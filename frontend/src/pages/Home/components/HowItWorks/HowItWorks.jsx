import {
  ArrowUpRight,
  Check,
  CloudOff,
  MessageCircle,
  Sprout,
  UserRound,
} from "lucide-react";

import { useLanguage } from "../../../../context/LanguageContext";
import "./HowItWorks.css";

const HowItWorks = () => {
  const { language } = useLanguage();

  const text =
    language === "hi"
      ? {
          eyebrow: "कैसे काम करता है",
          title: "खेती को समझना",
          accent: "अब आसान है।",
          description:
            "किसान सहायक आपकी जानकारी को समझकर खेती से जुड़े कामों के लिए उपयोगी और व्यक्तिगत सलाह देता है।",

          steps: [
            {
              number: "01",
              icon: UserRound,
              title: "अपनी जानकारी दें",
              text: "अपनी फसल, मिट्टी, खेत और खेती से जुड़ी जरूरी जानकारी दर्ज करें।",
              image:
                "https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=700&q=80",
            },
            {
              number: "02",
              icon: MessageCircle,
              title: "सवाल पूछें",
              text: "टेक्स्ट या आवाज़ से खेती से जुड़ा अपना सवाल सीधे पूछें।",
              image:
                "https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?auto=format&fit=crop&w=700&q=80",
            },
            {
              number: "03",
              icon: Sprout,
              title: "सलाह पाएं",
              text: "आपकी खेती के अनुसार आसान और उपयोगी सलाह तुरंत पाएं।",
              image:
                "https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&w=700&q=80",
            },
          ],

          offlineTitle: "इंटरनेट नहीं है?",
          offlineText: "जरूरी जानकारी और कुछ सुविधाएं ऑफलाइन भी उपलब्ध रहती हैं.",
          cta: "शुरू करें",
        }
      : {
          eyebrow: "HOW IT WORKS",
          title: "Making farming",
          accent: "simpler every day.",
          description:
            "Kisan Sahayak understands your farm information and turns it into practical, personalized guidance for everyday farming.",

          steps: [
            {
              number: "01",
              icon: UserRound,
              title: "Tell us about your farm",
              text: "Add your crop, soil, farm and other essential farming information.",
              image:
                "https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=700&q=80",
            },
            {
              number: "02",
              icon: MessageCircle,
              title: "Ask your question",
              text: "Ask your farming question directly using text or your voice.",
              image:
                "https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?auto=format&fit=crop&w=700&q=80",
            },
            {
              number: "03",
              icon: Sprout,
              title: "Get useful advice",
              text: "Receive simple and practical guidance based on your farm.",
              image:
                "https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&w=700&q=80",
            },
          ],

          offlineTitle: "No internet?",
          offlineText:
            "Important information and selected features remain available offline.",
          cta: "Get started",
        };

  return (
    <section className="how-section" id="home-how">
      <div className="how-container">
        <div className="how-header">
          <div>
            <div className="how-eyebrow">
              <span />
              {text.eyebrow}
            </div>

            <h2>
              {text.title}
              <em>{text.accent}</em>
            </h2>
          </div>

          <p>{text.description}</p>
        </div>

        <div className="how-steps">
          {text.steps.map((step) => {
            const Icon = step.icon;

            return (
              <div className="how-step" key={step.number}>
                {/* Step Photo Banner */}
                <div className="how-step-media">
                  <img
                    src={step.image}
                    alt={step.title}
                    className="how-step-image"
                    loading="lazy"
                  />
                  <div className="how-step-number">{step.number}</div>
                  <div className="how-step-icon">
                    <Icon size={20} strokeWidth={2} />
                  </div>
                </div>

                <div className="how-step-content">
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="how-bottom">
          <div className="how-offline">
            <div className="how-offline-icon">
              <CloudOff size={20} />
            </div>

            <div>
              <strong>{text.offlineTitle}</strong>
              <span>{text.offlineText}</span>
            </div>

            <div className="how-offline-check">
              <Check size={15} />
            </div>
          </div>

          <a href="/login" className="how-cta">
            {text.cta}
            <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;