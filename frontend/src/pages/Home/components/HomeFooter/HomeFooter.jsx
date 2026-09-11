import {
  ArrowUpRight,
  Leaf,
  Mail,
  MapPin,
  Sprout,
} from "lucide-react";

import { useLanguage } from "../../../../context/LanguageContext";
import "./HomeFooter.css";

const HomeFooter = () => {
  const { language } = useLanguage();

  const text =
    language === "hi"
      ? {
          tagline:
            "भारतीय किसानों के लिए आसान, भरोसेमंद और उपयोगी डिजिटल सहायक।",

          explore: "एक्सप्लोर करें",
          product: "सुविधाएं",
          connect: "जुड़ें",

          home: "होम",
          features: "सुविधाएं",
          how: "कैसे काम करता है",
          offline: "ऑफलाइन",

          crop: "फसल सलाह",
          fertilizer: "उर्वरक सलाह",
          irrigation: "सिंचाई सलाह",
          weather: "मौसम सलाह",
          disease: "रोग पहचान",
          schemes: "सरकारी योजनाएं",

          assistant: "किसान सहायक",
          email: "किसान सहायता",

          cta: "सहायक शुरू करें",

          bottom:
            "किसानों को बेहतर निर्णय लेने में मदद करने के लिए बनाया गया।",

          rights: "सर्वाधिकार सुरक्षित।",
        }
      : {
          tagline:
            "A simple, reliable and useful digital assistant built for Indian farmers.",

          explore: "Explore",
          product: "Features",
          connect: "Connect",

          home: "Home",
          features: "Features",
          how: "How it works",
          offline: "Offline",

          crop: "Crop Advice",
          fertilizer: "Fertilizer Advice",
          irrigation: "Irrigation Advice",
          weather: "Weather Advice",
          disease: "Disease Detection",
          schemes: "Government Schemes",

          assistant: "Kisan Sahayak",
          email: "Farmer Support",

          cta: "Start the assistant",

          bottom:
            "Built to help farmers make better everyday decisions.",

          rights: "All rights reserved.",
        };

  return (
    <footer className="home-footer" id="home-about">
      <div className="footer-container">

        {/* TOP */}

        <div className="footer-top">

          <div className="footer-brand">

            <a href="/" className="footer-logo">
              <span className="footer-logo-mark">
                <Leaf size={20} />
              </span>

              <span>Kisan Sahayak</span>
            </a>

            <p>{text.tagline}</p>

            <div className="footer-location">
              <MapPin size={14} />
              <span>India</span>
            </div>

          </div>

          <div className="footer-columns">

            {/* EXPLORE */}

            <div className="footer-column">
              <h3>{text.explore}</h3>

              <a href="/"> {text.home} </a>

              <a href="#home-features">
                {text.features}
              </a>

              <a href="#home-how">
                {text.how}
              </a>

              <a href="#home-offline">
                {text.offline}
              </a>
            </div>

            {/* PRODUCT */}

            <div className="footer-column">
              <h3>{text.product}</h3>

              <a href="/dashboard">{text.crop}</a>

              <a href="/dashboard">{text.fertilizer}</a>

              <a href="/dashboard">{text.irrigation}</a>

              <a href="/weather-test">{text.weather}</a>

              <a href="/disease-detection">{text.disease}</a>

              <a href="/government-schemes">{text.schemes}</a>
            </div>

            {/* CONNECT */}

            <div className="footer-column">
              <h3>{text.connect}</h3>

              <a href="/login">
                {text.assistant}
                <ArrowUpRight size={13} />
              </a>

              <a href="mailto:support@kisansahayak.in">
                <Mail size={13} />
                {text.email}
              </a>

              <div className="footer-socials">
  <a href="#" aria-label="Instagram">
    IG
  </a>

  <a href="#" aria-label="Facebook">
    FB
  </a>

  <a href="#" aria-label="LinkedIn">
    IN
  </a>

  <a href="#" aria-label="YouTube">
    YT
  </a>
</div>
            </div>

          </div>

        </div>

        {/* LARGE CTA */}

        <div className="footer-cta">

          <div className="footer-cta-icon">
            <Sprout size={25} />
          </div>

          <div className="footer-cta-content">
            <strong>{text.assistant}</strong>
            <span>{text.bottom}</span>
          </div>

          <a href="/login">
            {text.cta}
            <ArrowUpRight size={17} />
          </a>

        </div>

        {/* BOTTOM */}

        <div className="footer-bottom">

          <span>
            © {new Date().getFullYear()} Kisan Sahayak.{" "}
            {text.rights}
          </span>

          <span className="footer-made">
            <Leaf size={12} />
            Built for Indian farmers
          </span>

        </div>

      </div>
    </footer>
  );
};

export default HomeFooter;