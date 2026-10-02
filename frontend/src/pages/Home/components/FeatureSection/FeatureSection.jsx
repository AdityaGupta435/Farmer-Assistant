import {
  ArrowUpRight,
  CloudSun,
  Droplets,
  FlaskConical,
  Landmark,
  ScanSearch,
  Sprout,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import { useLanguage } from "../../../../context/LanguageContext";

import "./FeatureSection.css";

const FeatureSection = () => {
  const navigate = useNavigate();
  const { language } = useLanguage();

  const text =
    language === "hi"
      ? {
          tag: "किसान के लिए जरूरी सुविधाएँ",
          title: "आपके खेत की",
          accent: "हर जरूरत के लिए।",

          description:
            "फसल चुनने से लेकर बीमारी पहचानने और सरकारी योजनाओं तक — खेती के जरूरी फैसलों में एक ही जगह से मदद।",

          crop: "फसल सलाह",
          cropText:
            "मिट्टी, मौसम और खेत की स्थिति के अनुसार बेहतर फसल विकल्प।",

          fertilizer: "उर्वरक सलाह",
          fertilizerText:
            "फसल और मिट्टी के अनुसार संतुलित खाद और पोषक तत्वों की जानकारी।",

          irrigation: "सिंचाई सलाह",
          irrigationText:
            "फसल और मौसम की स्थिति के आधार पर पानी का सही समय और मात्रा।",

          weather: "मौसम सलाह",
          weatherText:
            "स्थानीय मौसम पूर्वानुमान के अनुसार खेती के कामों की बेहतर योजना।",

          disease: "रोग पहचान",
          diseaseText:
            "पत्तियों की तस्वीर खींचकर संभावित फसल रोग और तुरंत उपचार पाएं।",

          schemes: "सरकारी योजनाएँ",
          schemesText:
            "PM-किसान, फसल बीमा व अन्य योजनाओं की पात्रता और आवेदन गाइड।",

          explore: "विस्तार से देखें",
          viewAll: "सभी सुविधाएँ देखें",
        }
      : {
          tag: "ESSENTIAL FARMING TOOLS",
          title: "Everything your farm",
          accent: "needs, in one place.",

          description:
            "From crop selection to disease diagnosis and government subsidies — practical support for everyday farming decisions.",

          crop: "Crop Advice",
          cropText:
            "Scientific crop recommendations based on your soil, season and local climate.",

          fertilizer: "Fertilizer Guidance",
          fertilizerText:
            "Balanced NPK and micronutrient dosage tailored to your crop and soil type.",

          irrigation: "Irrigation Advisory",
          irrigationText:
            "Timely watering schedules based on soil moisture and live weather forecast.",

          weather: "Weather Forecast",
          weatherText:
            "Hyper-local weather insights to plan spraying, harvesting and field work.",

          disease: "AI Disease Detection",
          diseaseText:
            "Snap a leaf photo to diagnose crop diseases and get organic/chemical cures.",

          schemes: "Government Schemes",
          schemesText:
            "Explore PM-Kisan, PMFBY, KCC loans and subsidies you are eligible for.",

          explore: "Explore tool",
          viewAll: "Explore all features",
        };

  const features = [
    {
      number: "01",
      icon: Sprout,
      title: text.crop,
      description: text.cropText,
      route: "/crop-advice",
      image:
        "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=800&q=85",
      badge: language === "hi" ? "150+ फसलें" : "150+ Crops",
    },
    {
      number: "02",
      icon: FlaskConical,
      title: text.fertilizer,
      description: text.fertilizerText,
      route: "/fertilizer",
      image:
        "https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=800&q=85",
      badge: language === "hi" ? "सटीक मात्रा" : "Custom Dosage",
    },
    {
      number: "03",
      icon: Droplets,
      title: text.irrigation,
      description: text.irrigationText,
      route: "/irrigation",
      image:
        "https://images.unsplash.com/photo-1563514227147-6d2ff665a6a0?auto=format&fit=crop&w=800&q=85",
      badge: language === "hi" ? "पानी बचत" : "Water Saver",
    },
    {
      number: "04",
      icon: CloudSun,
      title: text.weather,
      description: text.weatherText,
      route: "/weather",
      image:
        "https://images.unsplash.com/photo-1495107334309-fcf20504a5ab?auto=format&fit=crop&w=800&q=85",
      badge: language === "hi" ? "लाइव मौसम" : "Live Weather",
    },
    {
      number: "05",
      icon: ScanSearch,
      title: text.disease,
      description: text.diseaseText,
      route: "/disease-detection",
      image:
        "https://images.unsplash.com/photo-1515150144380-bca9f1650ed9?auto=format&fit=crop&w=800&q=85",
      badge: language === "hi" ? "फोटो से पहचान" : "Photo AI",
    },
    {
      number: "06",
      icon: Landmark,
      title: text.schemes,
      description: text.schemesText,
      route: "/government-schemes",
      image:
        "https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?auto=format&fit=crop&w=800&q=85",
      badge: language === "hi" ? "सरकारी लाभ" : "Govt Subsidies",
    },
  ];

  return (
    <section className="home-features-section" id="home-features">
      <div className="home-features-inner">
        {/* Heading */}
        <div className="home-features-heading">
          <div>
            <span className="home-features-tag">
              <Sprout size={14} />
              {text.tag}
            </span>

            <h2>
              {text.title}
              <em>{text.accent}</em>
            </h2>
          </div>

          <p>{text.description}</p>
        </div>

        {/* Feature Grid with Vivid Photography */}
        <div className="home-feature-layout">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className={`home-feature-card ${index === 0 ? "large" : ""}`}
                onClick={() => navigate(feature.route)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter") navigate(feature.route);
                }}
              >
                {/* Photo Top Container */}
                <div className="home-feature-media">
                  <img
                    className="home-feature-image"
                    src={feature.image}
                    alt={feature.title}
                    loading={index === 0 ? "eager" : "lazy"}
                  />
                  <div className="home-feature-media-overlay" />

                  {/* Number & Badge on Photo */}
                  <div className="home-feature-media-top">
                    <span className="home-feature-number">{feature.number}</span>
                    <span className="home-feature-badge-pill">{feature.badge}</span>
                  </div>

                  {/* Icon floating on photo corner */}
                  <div className="home-feature-icon-badge">
                    <Icon size={20} strokeWidth={2} />
                  </div>
                </div>

                {/* Card Content Body */}
                <div className="home-feature-content">
                  <div className="home-feature-title-row">
                    <h3>{feature.title}</h3>
                    <span className="home-feature-arrow">
                      <ArrowUpRight size={17} />
                    </span>
                  </div>

                  <p>{feature.description}</p>

                  <span className="home-feature-explore">
                    {text.explore}
                    <ArrowUpRight size={14} />
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom */}
        <div className="home-features-bottom">
          <span>
            {language === "hi"
              ? "एक ही जगह से अपनी पूरी खेती का प्रबंधन करें"
              : "Manage and optimize your entire farm from one place"}
          </span>

          <button type="button" onClick={() => navigate("/dashboard")}>
            {text.viewAll}
            <ArrowUpRight size={17} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;