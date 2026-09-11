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
            "फसल और मिट्टी के अनुसार उर्वरक के बेहतर उपयोग की जानकारी।",

          irrigation: "सिंचाई सलाह",
          irrigationText:
            "फसल और मौसम की स्थिति के आधार पर सिंचाई की सलाह।",

          weather: "मौसम सलाह",
          weatherText:
            "मौसम की जानकारी के आधार पर खेती के काम की बेहतर योजना।",

          disease: "रोग पहचान",
          diseaseText:
            "पत्तियों की तस्वीर से संभावित फसल रोग की पहचान में सहायता।",

          schemes: "सरकारी योजनाएँ",
          schemesText:
            "किसानों के लिए उपलब्ध सरकारी योजनाओं और पात्रता की जानकारी।",

          explore: "जानें",
          viewAll: "सभी सुविधाएँ देखें",
        }
      : {
          tag: "ESSENTIAL FARMING TOOLS",
          title: "Everything your farm",
          accent: "needs, in one place.",

          description:
            "From crop selection to disease detection and government schemes — practical support for everyday farming decisions.",

          crop: "Crop advice",
          cropText:
            "Better crop choices based on your soil, weather and farm conditions.",

          fertilizer: "Fertilizer advice",
          fertilizerText:
            "Understand better fertilizer use based on your crop and soil.",

          irrigation: "Irrigation",
          irrigationText:
            "Make irrigation decisions using crop and weather conditions.",

          weather: "Weather",
          weatherText:
            "Plan important farm activities around current weather conditions.",

          disease: "Disease detection",
          diseaseText:
            "Get help identifying possible crop diseases from leaf images.",

          schemes: "Government schemes",
          schemesText:
            "Discover government schemes and understand farmer eligibility.",

          explore: "Explore",
          viewAll: "Explore all features",
        };

  const features = [
    {
      number: "01",
      icon: Sprout,
      title: text.crop,
      description: text.cropText,
      route: "/dashboard",

      // Unsplash agriculture / crop image
      image:
        "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1400&q=88",
    },

    {
      number: "02",
      icon: FlaskConical,
      title: text.fertilizer,
      description: text.fertilizerText,
      route: "/dashboard",

      image:
        "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=1400&q=88",
    },

    {
      number: "03",
      icon: Droplets,
      title: text.irrigation,
      description: text.irrigationText,
      route: "/dashboard",

      image:
        "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1400&q=88",
    },

    {
      number: "04",
      icon: CloudSun,
      title: text.weather,
      description: text.weatherText,
      route: "/weather-test",

      image:
        "https://images.unsplash.com/photo-1495107334309-fcf20504a5ab?auto=format&fit=crop&w=1400&q=88",
    },

    {
      number: "05",
      icon: ScanSearch,
      title: text.disease,
      description: text.diseaseText,
      route: "/disease-detection",

      image:
        "https://images.unsplash.com/photo-1515150144380-bca9f1650ed9?auto=format&fit=crop&w=1400&q=88",
    },

    {
      number: "06",
      icon: Landmark,
      title: text.schemes,
      description: text.schemesText,
      route: "/government-schemes",

      image:
        "https://plus.unsplash.com/premium_photo-1682092112837-3dcf3e85ea6c?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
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

        {/* Image Feature Grid */}
        <div className="home-feature-layout">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <button
                type="button"
                key={feature.title}
                className={`home-feature-card ${
                  index === 0 ? "large" : ""
                }`}
                onClick={() => navigate(feature.route)}
              >
                {/* Image */}
                <img
                  className="home-feature-image"
                  src={feature.image}
                  alt={feature.title}
                  loading={index === 0 ? "eager" : "lazy"}
                />

                {/* Overlay */}
                <div className="home-feature-overlay" />

                {/* Top */}
                <div className="home-feature-card-top">
                  <span className="home-feature-number">
                    {feature.number}
                  </span>

                  <span className="home-feature-arrow">
                    <ArrowUpRight size={18} />
                  </span>
                </div>

                {/* Icon */}
                <div className="home-feature-icon">
                  <Icon size={21} strokeWidth={1.9} />
                </div>

                {/* Content */}
                <div className="home-feature-content">
                  <h3>{feature.title}</h3>

                  <p>{feature.description}</p>

                  <span className="home-feature-explore">
                    {text.explore}
                    <ArrowUpRight size={14} />
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Bottom */}
        <div className="home-features-bottom">
          <span>
            {language === "hi"
              ? "एक ही जगह से अपनी खेती को बेहतर समझें"
              : "Understand your farm better from one place"}
          </span>

          <button
            type="button"
            onClick={() => navigate("/dashboard")}
          >
            {text.viewAll}
            <ArrowUpRight size={17} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;