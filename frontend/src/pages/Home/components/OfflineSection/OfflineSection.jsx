import {
  ArrowUpRight,
  Check,
  Cloud,
  CloudOff,
  Database,
  Download,
  Leaf,
  RefreshCw,
  Wifi,
} from "lucide-react";

import { useLanguage } from "../../../../context/LanguageContext";
import "./OfflineSection.css";

const OfflineSection = () => {
  const { language } = useLanguage();

  const text =
    language === "hi"
      ? {
          eyebrow: "ऑफलाइन भी तैयार",
          title: "इंटरनेट जाए,",
          accent: "काम नहीं।",
          description:
            "किसान सहायक को इस तरह बनाया गया है कि जरूरी जानकारी और चुनी हुई सुविधाएं कमजोर या बिना इंटरनेट कनेक्शन के भी उपलब्ध रहें।",

          online: "ऑनलाइन",
          offline: "ऑफलाइन",
          synced: "डेटा सुरक्षित है",

          stored: "स्थानीय रूप से उपलब्ध",
          storedText:
            "जरूरी जानकारी आपके डिवाइस पर सुरक्षित रूप से उपलब्ध रहती है।",

          sync: "कनेक्शन मिलते ही सिंक",
          syncText:
            "इंटरनेट वापस आने पर ऑनलाइन सेवाओं के साथ जानकारी सिंक की जा सकती है।",

          pwa: "ऐप जैसा अनुभव",
          pwaText:
            "PWA के कारण किसान इसे अपने मोबाइल पर ऐप की तरह इस्तेमाल कर सकते हैं।",

          download: "ऐप इंस्टॉल करें",
          secure: "आपका डेटा आपके नियंत्रण में",
          ready: "OFFLINE READY",

          features: [
            "महत्वपूर्ण जानकारी ऑफलाइन",
            "तेज़ और कम डेटा उपयोग",
            "कमज़ोर नेटवर्क के लिए बनाया गया",
          ],
        }
      : {
          eyebrow: "OFFLINE READY",
          title: "When internet goes,",
          accent: "your work doesn't.",
          description:
            "Kisan Sahayak is designed so important information and selected features remain available even with weak or no internet connectivity.",

          online: "Online",
          offline: "Offline",
          synced: "Data is safe",

          stored: "Available locally",
          storedText:
            "Important information can remain safely available on your device.",

          sync: "Sync when connected",
          syncText:
            "When connectivity returns, information can sync with online services.",

          pwa: "App-like experience",
          pwaText:
            "With PWA support, farmers can use the assistant like an app on their phone.",

          download: "Install the app",
          secure: "Your data stays under your control",
          ready: "OFFLINE READY",

          features: [
            "Important information offline",
            "Fast with lower data usage",
            "Designed for weak connectivity",
          ],
        };

  return (
    <section className="offline-section" id="home-offline">
      <div className="offline-container">

        {/* HEADER */}

        <div className="offline-header">

          <div>
            <div className="offline-eyebrow">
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

        {/* MAIN VISUAL */}

        <div className="offline-main">

          <div className="offline-visual">

            <div className="offline-visual-glow" />

            <div className="offline-device">

              <div className="offline-device-top">
                <span />
                <span />
                <span />
              </div>

              <div className="offline-device-screen">

                <div className="offline-status">

                  <div className="offline-status-icon">
                    <CloudOff size={18} />
                  </div>

                  <div>
                    <strong>{text.offline}</strong>
                    <span>{text.ready}</span>
                  </div>

                </div>

                <div className="offline-screen-divider" />

                <div className="offline-data-row">

                  <div className="offline-data-icon">
                    <Leaf size={17} />
                  </div>

                  <div>
                    <strong>{text.stored}</strong>
                    <span>{text.storedText}</span>
                  </div>

                  <Check size={16} />

                </div>

                <div className="offline-data-row">

                  <div className="offline-data-icon">
                    <RefreshCw size={17} />
                  </div>

                  <div>
                    <strong>{text.sync}</strong>
                    <span>{text.syncText}</span>
                  </div>

                  <Check size={16} />

                </div>

                <div className="offline-network">

                  <div className="offline-network-line">
                    <div className="offline-network-dot" />
                    <span />
                    <div className="offline-network-dot" />
                  </div>

                  <div className="offline-network-labels">
                    <span>{text.offline}</span>
                    <span>{text.online}</span>
                  </div>

                </div>

              </div>

            </div>

            <div className="offline-floating offline-floating-left">
              <CloudOff size={17} />
              <span>{text.offline}</span>
            </div>

            <div className="offline-floating offline-floating-right">
              <Wifi size={17} />
              <span>{text.online}</span>
            </div>

          </div>

          {/* CONTENT */}

          <div className="offline-content">

            <div className="offline-content-top">
              <div className="offline-content-icon">
                <Database size={21} />
              </div>

              <span>{text.secure}</span>
            </div>

            <h3>{text.pwa}</h3>

            <p>{text.pwaText}</p>

            <div className="offline-feature-list">

              {text.features.map((feature) => (
                <div className="offline-feature" key={feature}>
                  <span>
                    <Check size={13} />
                  </span>
                  {feature}
                </div>
              ))}

            </div>

            <a href="/login" className="offline-cta">
              <Download size={16} />
              {text.download}
              <ArrowUpRight size={16} />
            </a>

          </div>

        </div>

      </div>
    </section>
  );
};

export default OfflineSection;