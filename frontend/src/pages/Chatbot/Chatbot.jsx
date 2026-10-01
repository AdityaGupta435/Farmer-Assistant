import { useState } from "react";
import { MessageCircle, Send, Sprout, FlaskConical, Droplets, Bug } from "lucide-react";

import AppLayout from "../../components/layout/AppLayout";
import { useLanguage } from "../../context/LanguageContext";

import "./Chatbot.css";

/* =====================================================
   SAMPLE CONVERSATION DATA
===================================================== */

const SAMPLE_MESSAGES = [
  {
    id: 1,
    role: "bot",
    hi: "नमस्ते! मैं आपका AI किसान सहायक हूँ 🌾\nमैं फसल सलाह, खाद, कीट प्रबंधन और सिंचाई में आपकी मदद करूँगा।",
    en: "Hello! I'm your AI Farmer Assistant 🌾\nI can help you with crop advice, fertilizers, pest management, and irrigation.",
  },
  {
    id: 2,
    role: "user",
    hi: "मेरी गेहूँ की फसल में पत्तियाँ पीली हो रही हैं, क्या करूँ?",
    en: "The leaves of my wheat crop are turning yellow, what should I do?",
  },
  {
    id: 3,
    role: "bot",
    hi: "गेहूँ में पीली पत्तियाँ अक्सर नाइट्रोजन की कमी या पत्ती रस्ट (leaf rust) का संकेत होती हैं।\nकृपया फोटो अपलोड करें ताकि मैं सटीक जानकारी दे सकूँ।\n\n🔬 रोग पहचान के लिए /disease-detection पेज पर जाएं।",
    en: "Yellow leaves in wheat often indicate nitrogen deficiency or leaf rust.\nPlease upload a photo so I can give you precise advice.\n\n🔬 Visit the /disease-detection page for disease identification.",
  },
];

const SUGGESTED_CHIPS = [
  { labelHi: "फसल सलाह", labelEn: "Crop Advice", icon: Sprout },
  { labelHi: "खाद सिफ़ारिश", labelEn: "Fertilizer", icon: FlaskConical },
  { labelHi: "रोग पहचान", labelEn: "Disease", icon: Bug },
  { labelHi: "सिंचाई सलाह", labelEn: "Irrigation", icon: Droplets },
];


/* =====================================================
   CHATBOT PAGE
===================================================== */

function Chatbot() {
  const { language } = useLanguage();
  const isHindi = language === "hi";

  const pageTitle = isHindi ? "किसान AI सहायक" : "AI Farmer Assistant";

  return (
    <AppLayout pageTitle={pageTitle}>
      <div className="chatbot-page">

        {/* Header */}
        <div className="chatbot-header">
          <div className="chatbot-avatar">
            <MessageCircle size={22} />
          </div>
          <div className="chatbot-header-info">
            <div className="chatbot-header-name">
              {isHindi ? "किसान AI सहायक" : "Kisan AI Assistant"}
            </div>
            <div className="chatbot-header-status">
              <span className="chatbot-status-dot" />
              {isHindi ? "जल्द आ रहा है" : "Coming Soon"}
            </div>
          </div>
          <div className="chatbot-banner">
            ⏳ {isHindi ? "शीघ्र उपलब्ध" : "Coming Soon"}
          </div>
        </div>

        {/* Messages */}
        <div className="chatbot-messages">
          {SAMPLE_MESSAGES.map((msg) => (
            <div
              key={msg.id}
              className={`chatbot-bubble-row ${msg.role === "user" ? "user" : ""}`}
            >
              {msg.role === "bot" && (
                <div className="chatbot-bubble-avatar">
                  <MessageCircle size={14} />
                </div>
              )}
              {msg.role === "user" && (
                <div className="chatbot-bubble-avatar user-avatar">
                  KS
                </div>
              )}
              <div className={`chatbot-bubble ${msg.role}`}>
                {isHindi ? msg.hi : msg.en}
              </div>
            </div>
          ))}
        </div>

        {/* Suggested chips */}
        <div>
          <div className="chatbot-suggestions-label">
            {isHindi ? "सुझाए गए प्रश्न" : "Suggested Questions"}
          </div>
          <div className="chatbot-chips-row">
            {SUGGESTED_CHIPS.map((chip) => (
              <button
                key={chip.labelEn}
                className="chatbot-chip"
                disabled
                title={isHindi ? "जल्द आ रहा है" : "Coming soon"}
              >
                <chip.icon size={14} />
                {isHindi ? chip.labelHi : chip.labelEn}
              </button>
            ))}
          </div>
        </div>

        {/* Input row */}
        <div className="chatbot-input-row">
          <span className="chatbot-coming-soon-tooltip">
            {isHindi
              ? "AI चैटबॉट जल्द उपलब्ध होगा"
              : "AI chatbot coming soon"}
          </span>
          <input
            className="chatbot-input"
            placeholder={
              isHindi
                ? "अपना सवाल यहाँ लिखें... (जल्द उपलब्ध)"
                : "Type your question here... (coming soon)"
            }
            disabled
          />
          <div className="chatbot-send-btn">
            <Send size={16} />
          </div>
        </div>

      </div>
    </AppLayout>
  );
}

export default Chatbot;
