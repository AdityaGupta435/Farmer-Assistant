import {
  CloudOff,
  Languages,
  ShieldCheck,
  Sprout,
} from "lucide-react";

import { useLanguage } from "../../../../context/LanguageContext";

import "./TrustSection.css";

const TrustSection = () => {
  const { language } = useLanguage();

  const text =
    language === "hi"
      ? {
          intro:
            "खेती से जुड़े रोज़मर्रा के फैसलों को आसान बनाने के लिए बनाया गया।",

          offline: "ऑफलाइन पहले",
          offlineText:
            "इंटरनेट न होने पर भी जरूरी जानकारी आपके पास रहती है।",

          farmers: "किसानों के लिए",
          farmersText:
            "सरल भाषा और आसान अनुभव के साथ बनाया गया।",

          language: "आपकी भाषा",
          languageText:
            "हिन्दी और English में जानकारी और सलाह।",

          reliable: "विश्वसनीय जानकारी",
          reliableText:
            "खेती और सरकारी योजनाओं की उपयोगी जानकारी एक जगह।",
        }
      : {
          intro:
            "Built to make everyday farming decisions simpler and more accessible.",

          offline: "Offline first",
          offlineText:
            "Important information stays available even without internet.",

          farmers: "Built for farmers",
          farmersText:
            "Simple language and an easy experience designed around farmers.",

          language: "Your language",
          languageText:
            "Guidance and information available in Hindi and English.",

          reliable: "Useful information",
          reliableText:
            "Farming guidance and government schemes brought together.",
        };

  const items = [
    {
      icon: CloudOff,
      title: text.offline,
      description: text.offlineText,
    },
    {
      icon: Sprout,
      title: text.farmers,
      description: text.farmersText,
    },
    {
      icon: Languages,
      title: text.language,
      description: text.languageText,
    },
    {
      icon: ShieldCheck,
      title: text.reliable,
      description: text.reliableText,
    },
  ];

  return (
    <section className="home-trust-section">
      <div className="home-trust-inner">
        <div className="home-trust-intro">
          <span className="home-trust-label">
            {language === "hi" ? "किसान सहायक" : "KISAN SAHAYAK"}
          </span>

          <p>{text.intro}</p>

          <div className="trust-farmer-badge">
            <div className="trust-avatars">
              <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=80&h=80&q=80" alt="Farmer" loading="lazy" />
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&h=80&q=80" alt="Farmer" loading="lazy" />
              <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=80&h=80&q=80" alt="Farmer" loading="lazy" />
            </div>
            <span>{language === "hi" ? "10,000+ किसान समुदाय" : "10,000+ Farmer Community"}</span>
          </div>
        </div>

        <div className="home-trust-grid">
          {items.map((item) => {
            const Icon = item.icon;

            return (
              <div className="home-trust-item" key={item.title}>
                <div className="home-trust-icon">
                  <Icon size={19} strokeWidth={1.8} />
                </div>

                <div className="home-trust-content">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TrustSection;