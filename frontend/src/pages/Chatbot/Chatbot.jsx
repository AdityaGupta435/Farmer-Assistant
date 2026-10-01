import { useState, useRef, useEffect } from "react";
import {
  MessageCircle,
  Send,
  Sprout,
  FlaskConical,
  Droplets,
  Bug,
  Sparkles,
  CloudSun,
  ScrollText,
} from "lucide-react";

import AppLayout from "../../components/layout/AppLayout";
import { useLanguage } from "../../context/LanguageContext";
import { getAuthSession } from "../../services/storage/authStorage";
import useNetworkStatus from "../../hooks/useNetworkStatus";

import "./Chatbot.css";

/* =====================================================
   API CALL
===================================================== */

const sendChatMessage = async (message, language) => {
  const session = getAuthSession();
  const token = session?.token;

  const headers = { "Content-Type": "application/json" };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch("http://localhost:5000/api/chatbot/message", {
    method: "POST",
    headers,
    body: JSON.stringify({ message, language }),
  });

  const json = await res.json();
  if (!res.ok) {
    throw new Error(json.message || "Failed to get reply");
  }
  return json.data;
};

/* =====================================================
   OFFLINE FALLBACK ANSWERS
===================================================== */

const OFFLINE_ANSWERS = {
  hi: {
    fertilizer: "संतुलित खाद प्रबंधन के लिए: बुवाई के समय DAP (50 किग्रा/एकड़) + पोटाश डालें। पहली सिंचाई पर यूरिया और जिंक दें। (नोट: आप ऑफलाइन हैं, इंटरनेट कनेक्ट होने पर लाइव AI सलाह मिलेगी।)",
    irrigation: "सिंचाई सलाह: सुबह या शाम के समय पानी दें। क्रांतिक अवस्थाओं (कल्ला फूटते व फूल आते समय) पानी की कमी न होने दें। (ऑफलाइन उत्तर)",
    disease: "रोग नियंत्रण: यदि पत्तियों पर धब्बे हैं तो मैंकोजेब (2 ग्राम/लीटर) का छिड़काव करें। रस चूसक कीटों के लिए नीम तेल (5 मिली/लीटर) का प्रयोग करें। (ऑफलाइन उत्तर)",
    weather: "मौसम सलाह: मौसम अपडेट के लिए इंटरनेट आवश्यक है। कृपया नेटवर्क से जुड़ें।",
    default: "नमस्ते किसान भाई! आप वर्तमान में ऑफलाइन हैं। फसल, खाद, सिंचाई और कीट से जुड़े बुनियादी उत्तर यहाँ उपलब्ध हैं। संपूर्ण AI सलाह के लिए इंटरनेट से जुड़ें।",
  },
  en: {
    fertilizer: "For balanced fertilization: Apply DAP (50kg/acre) + MOP at sowing. Top-dress with Urea and Zinc at first irrigation. (Offline note: connect to internet for live AI answers.)",
    irrigation: "Irrigation advice: Irrigate early morning or evening. Ensure moisture during critical growth stages. (Offline response)",
    disease: "Disease control: For fungal spots, spray Mancozeb @ 2g/litre. For sucking pests, use Neem oil @ 5ml/litre. (Offline response)",
    weather: "Weather updates require internet connectivity. Please connect to a network.",
    default: "Hello! You are currently offline. Basic advisory for crops, fertilizer, and irrigation is available. Connect to the internet for full AI reasoning.",
  },
};

const getOfflineReply = (text, lang) => {
  const dict = OFFLINE_ANSWERS[lang] || OFFLINE_ANSWERS.hi;
  const q = text.toLowerCase();
  if (q.includes("खाद") || q.includes("fertilizer") || q.includes("यूरिया") || q.includes("dap")) return dict.fertilizer;
  if (q.includes("सिंचाई") || q.includes("पानी") || q.includes("irrigation")) return dict.irrigation;
  if (q.includes("रोग") || q.includes("disease") || q.includes("कीट") || q.includes("pest")) return dict.disease;
  if (q.includes("मौसम") || q.includes("weather")) return dict.weather;
  return dict.default;
};

/* =====================================================
   SUGGESTED CHIPS
===================================================== */

const SUGGESTED_CHIPS = [
  {
    labelHi: "गेहूँ में खाद प्रबंधन",
    labelEn: "Wheat fertilizer plan",
    icon: FlaskConical,
    queryHi: "गेहूँ की फसल में खाद कब और कितनी डालें?",
    queryEn: "When and how much fertilizer to apply in wheat?",
  },
  {
    labelHi: "धान में सिंचाई का समय",
    labelEn: "Paddy irrigation timing",
    icon: Droplets,
    queryHi: "धान की फसल में सिंचाई का सही समय क्या है?",
    queryEn: "What is the optimal irrigation timing for paddy?",
  },
  {
    labelHi: "पत्तियों का पीलापन",
    labelEn: "Yellow leaves remedy",
    icon: Bug,
    queryHi: "फसल की पत्तियाँ पीली पड़ रही हैं, क्या इलाज है?",
    queryEn: "Crop leaves are turning yellow, what is the remedy?",
  },
  {
    labelHi: "PM-किसान योजना",
    labelEn: "PM-Kisan Scheme",
    icon: ScrollText,
    queryHi: "PM किसान योजना की जानकारी और पात्रता क्या है?",
    queryEn: "What is the eligibility for PM-Kisan scheme?",
  },
];


/* =====================================================
   MAIN CHATBOT COMPONENT
===================================================== */

function Chatbot() {
  const { language } = useLanguage();
  const { isOffline } = useNetworkStatus();
  const isHindi = language === "hi";

  const session = getAuthSession();
  const farmerName = session?.user?.name;

  const [messages, setMessages] = useState([
    {
      id: "welcome",
      role: "bot",
      text: isHindi
        ? `नमस्ते ${farmerName ? farmerName + " जी" : "किसान भाई"}! 🙏\nमैं आपका व्यक्तिगत AI किसान सहायक हूँ।\n\nआप मुझसे फसल, खाद, सिंचाई, मौसम या सरकारी योजनाओं के बारे में कोई भी सवाल पूछ सकते हैं।`
        : `Hello ${farmerName || "Farmer"}! 🙏\nI am your personalized AI Farming Assistant.\n\nAsk me anything about crops, fertilizers, irrigation, weather, or government schemes.`,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSend = async (textToSend) => {
    const query = (textToSend || input).trim();
    if (!query || loading) return;

    const userMsg = {
      id: String(Date.now()),
      role: "user",
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      if (isOffline) {
        // Fast offline simulated response
        await new Promise((r) => setTimeout(r, 600));
        const offlineReply = getOfflineReply(query, language);
        setMessages((prev) => [
          ...prev,
          {
            id: String(Date.now() + 1),
            role: "bot",
            text: offlineReply,
            source: "offline",
            timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          },
        ]);
      } else {
        // Live backend reasoning engine
        const result = await sendChatMessage(query, language);
        setMessages((prev) => [
          ...prev,
          {
            id: String(Date.now() + 1),
            role: "bot",
            text: result.reply,
            source: result.source,
            timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          },
        ]);
      }
    } catch (err) {
      console.error("Chat error:", err);
      // Friendly fallback even on network error
      const fallback = getOfflineReply(query, language);
      setMessages((prev) => [
        ...prev,
        {
          id: String(Date.now() + 1),
          role: "bot",
          text: fallback,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const pageTitle = isHindi ? "किसान AI सहायक" : "AI Farmer Assistant";

  return (
    <AppLayout pageTitle={pageTitle}>
      <div className="chatbot-page">

        {/* Chatbot Header */}
        <div className="chatbot-header">
          <div className="chatbot-avatar">
            <Sparkles size={22} color="white" />
          </div>
          <div className="chatbot-header-info">
            <div className="chatbot-header-name">
              {isHindi ? "किसान AI सहायक" : "Kisan AI Assistant"}
            </div>
            <div className="chatbot-header-status">
              <span className="chatbot-status-dot" />
              {isOffline
                ? (isHindi ? "ऑफलाइन मोड" : "Offline mode")
                : (isHindi ? "सक्रिय और तैयार" : "Active & Ready")}
            </div>
          </div>
          <div className="chatbot-banner">
            {isOffline ? "📵 " + (isHindi ? "ऑफलाइन" : "Offline") : "✨ " + (isHindi ? "AI संचालित" : "AI Powered")}
          </div>
        </div>

        {/* Messages List */}
        <div className="chatbot-messages">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`chatbot-bubble-row ${msg.role === "user" ? "user" : ""}`}
            >
              {msg.role === "bot" && (
                <div className="chatbot-bubble-avatar">
                  🌾
                </div>
              )}
              {msg.role === "user" && (
                <div className="chatbot-bubble-avatar user-avatar">
                  {farmerName ? farmerName.slice(0, 2).toUpperCase() : "KS"}
                </div>
              )}
              <div className="chatbot-bubble-container">
                <div className={`chatbot-bubble ${msg.role}`}>
                  {msg.text.split("\n").map((line, idx) => (
                    <span key={idx}>
                      {line}
                      {idx < msg.text.split("\n").length - 1 && <br />}
                    </span>
                  ))}
                </div>
                <div className="chatbot-time">{msg.timestamp}</div>
              </div>
            </div>
          ))}

          {loading && (
            <div className="chatbot-bubble-row">
              <div className="chatbot-bubble-avatar">🌾</div>
              <div className="chatbot-bubble bot typing">
                <span className="typing-dot" />
                <span className="typing-dot" />
                <span className="typing-dot" />
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Prompt Chips */}
        <div className="chatbot-chips-area">
          <div className="chatbot-chips-label">
            {isHindi ? "सुझाए गए सवाल:" : "Suggested topics:"}
          </div>
          <div className="chatbot-chips-row">
            {SUGGESTED_CHIPS.map((chip, idx) => (
              <button
                key={idx}
                type="button"
                className="chatbot-chip"
                onClick={() => handleSend(isHindi ? chip.queryHi : chip.queryEn)}
                disabled={loading}
              >
                <chip.icon size={13} />
                {isHindi ? chip.labelHi : chip.labelEn}
              </button>
            ))}
          </div>
        </div>

        {/* Input Bar */}
        <form
          className="chatbot-input-bar"
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
        >
          <input
            type="text"
            className="chatbot-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={
              isHindi
                ? "अपनी फसल या खेती से जुड़ा सवाल पूछें..."
                : "Ask anything about your crops, farming..."
            }
            disabled={loading}
          />
          <button
            type="submit"
            className="chatbot-send-btn"
            disabled={!input.trim() || loading}
            aria-label="Send message"
          >
            <Send size={18} />
          </button>
        </form>

      </div>
    </AppLayout>
  );
}

export default Chatbot;
