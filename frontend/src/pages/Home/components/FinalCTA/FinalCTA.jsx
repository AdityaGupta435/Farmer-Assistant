import {
  ArrowUpRight,
  Check,
  Leaf,
  Mic,
  Sprout,
  Sparkles,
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
          accent: "आपका डिजिटल साथी।",
          description:
            "अपनी खेती से जुड़ी हर जानकारी एक जगह सुरक्षित रखें और समय पर सटीक AI सलाह पाएं। बिना इंटरनेट भी हमेशा तैयार।",

          cta: "किसान सहायक शुरू करें",
          login: "पहले से खाता है?",

          points: [
            "100% फ्री में इस्तेमाल करें",
            "सरल हिंदी और English",
            "कमजोर नेटवर्क में भी चालू",
          ],

          farmer: "भारतीय किसानों के लिए",
          smart: "Smart Farming",
        }
      : {
          eyebrow: "FARM BETTER, EVERY DAY",
          title: "Your farm.",
          accent: "Your digital companion.",
          description:
            "Keep your farming information in one place and get timely, scientific guidance. Always available, even without internet.",

          cta: "Start Kisan Sahayak",
          login: "Already have an account?",

          points: [
            "100% free to use",
            "Simple Hindi & English",
            "Works with weak or no internet",
          ],

          farmer: "Built for Indian Farmers",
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

        {/* Visual Showcase with High-Res Photography */}
        <div className="final-cta-visual">
          <div className="final-cta-photo-frame">
            <img
              src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=85"
              alt="Golden sunlit agricultural field"
              className="final-cta-photo"
              loading="lazy"
            />
            <div className="final-cta-photo-overlay" />

            <div className="final-cta-floating final-floating-one">
              <Mic size={15} />
              <span>आवाज़ से पूछें</span>
            </div>

            <div className="final-cta-floating final-floating-two">
              <Leaf size={15} />
              <span>{text.farmer}</span>
            </div>

            <div className="final-cta-badge">
              <Sparkles size={13} />
              <span>{text.smart}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;