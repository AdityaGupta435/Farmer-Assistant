import {
  ArrowUpRight,
  Check,
  Leaf,
  Mic,
  Sprout,
} from "lucide-react";

import { useLanguage } from "../../../../context/LanguageContext";
import "./FinalCTA.css";

const FinalCTA = () => {
  const { language } = useLanguage();

  const text =
    language === "hi"
      ? {
          eyebrow: "आज से बेहतर खेती",
          title: "आपका खेत।",
          accent: "आपका सहायक।",
          description:
            "अपनी खेती से जुड़ी जानकारी एक जगह रखें और सही समय पर उपयोगी सलाह पाएं।",

          cta: "किसान सहायक शुरू करें",
          login: "पहले से खाता है?",

          points: [
            "फ्री में इस्तेमाल करें",
            "हिंदी और अंग्रेज़ी",
            "ऑफलाइन भी उपलब्ध",
          ],

          farmer: "किसानों के लिए बनाया गया",
          smart: "Smart Farming",
        }
      : {
          eyebrow: "FARM BETTER, EVERY DAY",
          title: "Your farm.",
          accent: "Your assistant.",
          description:
            "Keep your farming information in one place and get useful guidance when you need it.",

          cta: "Start Kisan Sahayak",
          login: "Already have an account?",

          points: [
            "Free to use",
            "Hindi & English",
            "Available offline too",
          ],

          farmer: "Built for farmers",
          smart: "Smart Farming",
        };

  return (
    <section className="final-cta-section">
      <div className="final-cta-container">

        <div className="final-cta-content">

          <div className="final-cta-eyebrow">
            <span />
            {text.eyebrow}
          </div>

          <h2>
            {text.title}
            <em>{text.accent}</em>
          </h2>

          <p>{text.description}</p>

          <div className="final-cta-points">
            {text.points.map((point) => (
              <div key={point}>
                <span>
                  <Check size={13} />
                </span>
                {point}
              </div>
            ))}
          </div>

          <div className="final-cta-actions">
            <a href="/login" className="final-cta-primary">
              {text.cta}
              <ArrowUpRight size={18} />
            </a>

            <div className="final-cta-login">
              <span>{text.login}</span>
              <a href="/login">Login</a>
            </div>
          </div>

        </div>

        <div className="final-cta-visual">

          <div className="final-cta-circle final-circle-one" />
          <div className="final-cta-circle final-circle-two" />

          <div className="final-cta-leaf final-leaf-one">
            <Leaf size={24} />
          </div>

          <div className="final-cta-leaf final-leaf-two">
            <Sprout size={21} />
          </div>

          <div className="final-cta-main-icon">
            <Sprout size={48} strokeWidth={1.3} />
          </div>

          <div className="final-cta-floating final-floating-one">
            <Mic size={16} />
            <span>Voice</span>
          </div>

          <div className="final-cta-floating final-floating-two">
            <Leaf size={16} />
            <span>{text.farmer}</span>
          </div>

          <div className="final-cta-badge">
            <span />
            {text.smart}
          </div>

        </div>

      </div>
    </section>
  );
};

export default FinalCTA;