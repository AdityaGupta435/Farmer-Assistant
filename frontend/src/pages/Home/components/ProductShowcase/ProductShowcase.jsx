import {
  ArrowUpRight,
  CloudSun,
  Droplets,
  Leaf,
  ScanSearch,
  Sprout,
} from "lucide-react";

import { useLanguage } from "../../../../context/LanguageContext";

import "./ProductShowcase.css";

const ProductShowcase = () => {
  const { language } = useLanguage();

  const text =
    language === "hi"
      ? {
          tag: "एक जगह, पूरी खेती",
          title: "आपकी खेती के लिए",
          accent: "एक समझदार साथी।",
          description:
            "किसान सहायक आपके खेत से जुड़े जरूरी सवालों को समझकर सही समय पर सही जानकारी तक पहुँचने में मदद करता है.",

          crop: "फसल सलाह",
          cropText: "आपकी मिट्टी और फसल के अनुसार बेहतर विकल्प।",

          weather: "मौसम",
          weatherText: "मौसम की जानकारी के आधार पर खेती की सलाह।",

          disease: "रोग पहचान",
          diseaseText: "पत्तियों की तस्वीर से संभावित बीमारी की पहचान।",

          irrigation: "सिंचाई",
          irrigationText: "फसल और मौसम के अनुसार सिंचाई की सलाह।",

          open: "शुरू करें",

          preview: "आज की खेती की सलाह",
          cropName: "सोयाबीन",
          season: "खरीफ सीजन",
          advice: "आज खेत की नमी जाँचें",
          adviceText:
            "मौसम और फसल की स्थिति को देखते हुए सिंचाई का निर्णय लें।",
        }
      : {
          tag: "ONE PLACE FOR YOUR FARM",
          title: "One assistant for",
          accent: "everyday farming.",
          description:
            "Kisan Sahayak helps farmers find useful information and make better decisions around their crops, weather, soil and farm activities.",

          crop: "Crop advice",
          cropText: "Better crop choices based on your soil and farm.",

          weather: "Weather",
          weatherText: "Farming guidance based on current conditions.",

          disease: "Disease detection",
          diseaseText: "Identify possible crop diseases from leaf images.",

          irrigation: "Irrigation",
          irrigationText: "Irrigation guidance based on crop and conditions.",

          open: "Get started",

          preview: "Today's farm advice",
          cropName: "Soybean",
          season: "Kharif season",
          advice: "Check field moisture today",
          adviceText:
            "Consider crop and weather conditions before deciding irrigation.",
        };

  const features = [
    {
      icon: Sprout,
      title: text.crop,
      description: text.cropText,
      thumbnail:
        "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=160&h=160&q=80",
    },
    {
      icon: CloudSun,
      title: text.weather,
      description: text.weatherText,
      thumbnail:
        "https://images.unsplash.com/photo-1495107334309-fcf20504a5ab?auto=format&fit=crop&w=160&h=160&q=80",
    },
    {
      icon: ScanSearch,
      title: text.disease,
      description: text.diseaseText,
      thumbnail:
        "https://images.unsplash.com/photo-1515150144380-bca9f1650ed9?auto=format&fit=crop&w=160&h=160&q=80",
    },
    {
      icon: Droplets,
      title: text.irrigation,
      description: text.irrigationText,
      thumbnail:
        "https://images.unsplash.com/photo-1563514227147-6d2ff665a6a0?auto=format&fit=crop&w=160&h=160&q=80",
    },
  ];

  return (
    <section className="home-product-section" id="home-product">
      <div className="home-product-inner">
        {/* Heading */}
        <div className="home-product-heading">
          <div className="home-product-copy">
            <span className="home-product-tag">
              <Leaf size={13} />
              {text.tag}
            </span>

            <h2>
              {text.title}
              <em>{text.accent}</em>
            </h2>

            <p>{text.description}</p>
          </div>

          <a href="/login" className="home-product-link">
            <span>{text.open}</span>
            <ArrowUpRight size={17} />
          </a>
        </div>

        {/* Showcase */}
        <div className="home-product-showcase">
          {/* Product visual */}
          <div className="home-product-visual">
            <div className="home-product-background-glow" />

            <div className="home-product-phone">
              <div className="home-product-phone-top">
                <span />
                <span />
              </div>

              <div className="home-product-phone-header">
                <div>
                  <small>
                    {language === "hi" ? "नमस्ते किसान" : "Hello farmer"}
                  </small>
                  <strong>{text.preview}</strong>
                </div>

                <div className="home-product-profile">
                  <Leaf size={15} />
                </div>
              </div>

              {/* Weather Mini Card */}
              <div className="home-product-weather-card">
                <div>
                  <span>
                    <CloudSun size={17} />
                    {language === "hi" ? "आज का मौसम" : "Today's weather"}
                  </span>
                  <strong>28°</strong>
                </div>
                <small>
                  {language === "hi" ? "आंशिक बादल • 45% नमी" : "Partly cloudy • 45% Humidity"}
                </small>
              </div>

              {/* Advice Card with Real Crop Photo */}
              <div className="home-product-advice-card">
                <div className="home-product-crop-media">
                  <img
                    src="https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&w=500&q=80"
                    alt="Healthy soybean crop"
                    className="phone-crop-img"
                    loading="lazy"
                  />
                  <span className="crop-photo-tag">
                    {text.cropName} • {text.season}
                  </span>
                </div>

                <div className="home-product-advice-title">
                  <span className="home-product-advice-icon">
                    <Sprout size={15} />
                  </span>
                  <div>
                    <strong>{text.advice}</strong>
                  </div>
                </div>

                <p>{text.adviceText}</p>
              </div>

              {/* Mini Features Grid with Photos */}
              <div className="home-product-mini-grid">
                <div className="mini-photo-item">
                  <img
                    src="https://images.unsplash.com/photo-1563514227147-6d2ff665a6a0?auto=format&fit=crop&w=150&h=150&q=80"
                    alt="Irrigation"
                    className="mini-grid-thumb"
                  />
                  <div className="mini-photo-info">
                    <Droplets size={13} />
                    <span>{text.irrigation}</span>
                  </div>
                </div>

                <div className="mini-photo-item">
                  <img
                    src="https://images.unsplash.com/photo-1515150144380-bca9f1650ed9?auto=format&fit=crop&w=150&h=150&q=80"
                    alt="Disease scan"
                    className="mini-grid-thumb"
                  />
                  <div className="mini-photo-info">
                    <ScanSearch size={13} />
                    <span>{text.disease}</span>
                  </div>
                </div>
              </div>

              <div className="home-product-phone-nav">
                <span className="active">
                  <Sprout size={14} />
                </span>
                <span>
                  <CloudSun size={14} />
                </span>
                <span>
                  <ScanSearch size={14} />
                </span>
              </div>
            </div>
          </div>

          {/* Feature list with photographic thumbnails */}
          <div className="home-product-features">
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <div
                  className={`home-product-feature ${
                    index === 0 ? "featured" : ""
                  }`}
                  key={feature.title}
                >
                  <img
                    src={feature.thumbnail}
                    alt={feature.title}
                    className="home-feature-thumb"
                    loading="lazy"
                  />

                  <div className="home-product-feature-icon">
                    <Icon size={20} strokeWidth={1.9} />
                  </div>

                  <div className="home-product-feature-text">
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </div>

                  <ArrowUpRight
                    className="home-product-feature-arrow"
                    size={18}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;