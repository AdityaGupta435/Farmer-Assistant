/**
 * Farmer AI Assistant — Context-Aware Reasoning Engine
 *
 * Grounded in:
 * 1. Farmer profile (name, language, location)
 * 2. Farmer's farms (soil type, water source, area)
 * 3. Farmer's active crops (growth stage, sowing date, season)
 * 4. Crop knowledge base (150+ crops)
 * 5. Fertilizer & irrigation advisory guidelines
 * 6. Disease detection data
 * 7. Government schemes eligibility
 *
 * Supports:
 * - Direct Gemini API integration when GEMINI_API_KEY is present
 * - Offline/local intelligent domain-specific reasoning engine as fallback
 */

const Crop = require("../models/Crop");
const Farm = require("../models/Farm");
const FarmCrop = require("../models/FarmCrop");
const Disease = require("../models/Disease");
const GovernmentScheme = require("../models/GovernmentScheme");

/**
 * Gather complete farmer context from MongoDB
 */
async function getFarmerContext(farmerId) {
  try {
    const farms = await Farm.find({ farmer: farmerId });
    const farmIds = farms.map((f) => f._id);

    const farmCrops = await FarmCrop.find({ farm: { $in: farmIds } })
      .populate("crop")
      .populate("farm");

    const schemes = await GovernmentScheme.find({ isActive: true }).limit(5);

    return {
      farms,
      farmCrops,
      schemes,
    };
  } catch (err) {
    console.error("Error gathering farmer context:", err);
    return { farms: [], farmCrops: [], schemes: [] };
  }
}

/**
 * Local domain reasoning engine for agricultural advisory
 */
async function generateLocalResponse(message, user, context, language = "hi") {
  const isHi = language === "hi";
  const query = message.toLowerCase();

  const farms = context.farms || [];
  const farmCrops = context.farmCrops || [];
  const activeCrops = farmCrops.filter((fc) => fc.status === "growing");
  const cropNames = activeCrops.map((fc) => fc.crop?.name || fc.crop?.hindiName).filter(Boolean);
  const soilTypes = [...new Set(farms.map((f) => f.soilType).filter(Boolean))];
  const waterSources = [...new Set(farms.map((f) => f.waterSource).filter(Boolean))];

  // 1. GREETINGS
  if (query.match(/^(hi|hello|namaste|नमस्ते|प्रणाम|हेलो|राम राम)/)) {
    const farmerName = user?.name ? `${user.name} जी` : (isHi ? "किसान भाई" : "Farmer");
    const cropContext = cropNames.length > 0
      ? (isHi ? `\nआपकी मुख्य फसलें: ${cropNames.join(", ")} हैं।` : `\nYour active crops: ${cropNames.join(", ")}.`)
      : "";

    return isHi
      ? `नमस्ते ${farmerName}! 🙏\nमैं आपका डिजिटल किसान सहायक हूँ। आप मुझसे फसल, खाद, सिंचाई, मौसम या सरकारी योजनाओं के बारे में पूछ सकते हैं।${cropContext}\n\nआज मैं आपकी क्या सहायता कर सकता हूँ?`
      : `Hello ${farmerName}! 🙏\nI am your digital farming assistant. Ask me anything about crops, fertilizers, irrigation, weather, or government schemes.${cropContext}\n\nHow can I help you today?`;
  }

  // 2. FERTILIZER / KHAD INQUIRY
  if (query.match(/(fertilizer|खाद|यूरिया|urea|dap|npk|पोटाश|potash|गोबर|zinc|जिंक)/)) {
    let advice = "";
    if (activeCrops.length > 0) {
      const fc = activeCrops[0];
      const cName = isHi ? (fc.crop?.hindiName || fc.crop?.name) : fc.crop?.name;
      const stage = fc.growthStage || "growing";

      advice = isHi
        ? `आपकी ${cName} की फसल (अवस्था: ${stage}) के लिए खाद सलाह:\n` +
          `• बुवाई के समय: DAP (50 किग्रा/एकड़) + MOP/पोटाश (20 किग्रा/एकड़) डालें।\n` +
          `• पहली सिंचाई पर: यूरिया (30-40 किग्रा/एकड़) और जिंक सल्फेट (5 किग्रा) का छिड़काव करें।\n` +
          `• फूल और दाना बनते समय: NPK 19:19:19 का 1% घोल बनाकर स्प्रे करें।\n` +
          `💡 विस्तृत सिफ़ारिश के लिए 'खाद सिफ़ारिश' (/fertilizer) सेक्शन देखें।`
        : `Fertilizer advice for your ${cName} (Stage: ${stage}):\n` +
          `• At sowing: Apply DAP (50 kg/acre) + MOP (20 kg/acre).\n` +
          `• First irrigation: Apply Urea (30-40 kg/acre) + Zinc Sulphate (5 kg).\n` +
          `• Flowering/Grain formation: Foliar spray of NPK 19:19:19 @ 1% solution.\n` +
          `💡 See the full Fertilizer section (/fertilizer) for custom dosage.`;
    } else {
      advice = isHi
        ? `संतुलित खाद प्रबंधन के लिए:\n` +
          `• हमेशा मिट्टी जाँच (Soil Test) के आधार पर ही NPK का अनुपात तय करें।\n` +
          `• सामान्यतः N:P:K का आदर्श अनुपात 4:2:1 माना जाता है।\n` +
          `• जैविक खाद (गोबर की सड़ी खाद) 4-5 टन प्रति एकड़ डालने से मिट्टी की उर्वरता बढ़ती है।`
        : `For balanced fertilizer management:\n` +
          `• Base application on soil test results whenever possible.\n` +
          `• Standard ideal N:P:K ratio is approximately 4:2:1.\n` +
          `• Apply 4-5 tonnes/acre of well-rotted FYM to improve soil structure.`;
    }
    return advice;
  }

  // 3. IRRIGATION / WATER INQUIRY
  if (query.match(/(irrigation|सिंचाई|पानी|water|drip|sprinkler|नलकूप|बोरवेल)/)) {
    const waterContext = waterSources.length > 0 ? waterSources.join(", ") : (isHi ? "नलकूप" : "Tubewell");
    return isHi
      ? `सिंचाई प्रबंधन सलाह (जल स्रोत: ${waterContext}):\n` +
        `• सुबह या शाम के समय सिंचाई करें ताकि वाष्पीकरण से पानी का नुकसान कम हो।\n` +
        `• फसल की क्रांतिक अवस्थाओं (जैसे कल्ले फूटते समय, फूल आने पर, दाना भरते समय) पर पानी की कमी न होने दें।\n` +
        `• संभव हो तो ड्रिप या स्प्रिंकलर प्रणाली अपनाएं जिससे 40-50% पानी की बचत होती है।\n` +
        `💧 दैनिक सिंचाई सलाह के लिए 'सिंचाई सलाह' (/irrigation) सेक्शन देखें।`
      : `Irrigation advice (Water Source: ${waterContext}):\n` +
        `• Irrigate in early morning or evening to minimize evaporative loss.\n` +
        `• Critical stages: Tillering/Crown root, Flowering, and Grain filling must not face moisture stress.\n` +
        `• Consider Drip or Sprinkler systems to save 40-50% water.\n` +
        `💧 Check the Irrigation section (/irrigation) for daily watering recommendations.`;
  }

  // 4. DISEASE / PEST INQUIRY
  if (query.match(/(disease|रोग|बीमारी|कीट|pest|कीड़ा|fungus|फफूंद|सफेद मक्खी|rust|झुलसा|पीला|yellow)/)) {
    return isHi
      ? `रोग और कीट प्रबंधन सलाह:\n` +
        `• यदि पत्तियों पर धब्बे, पीलापन या सिकुड़न दिखाई दे रही है, तो तुरंत 'रोग पहचान' (/disease-detection) पेज पर पत्ती की फोटो अपलोड करें। हमारा AI मॉडल रोग की पहचान कर तुरंत उपचार बताएगा।\n` +
        `• सामान्य फफूंद जनित रोगों के लिए: मैंकोजेब (Mancozeb) 2 ग्राम प्रति लीटर पानी का छिड़काव करें।\n` +
        `• रस चूसक कीटों (माहू, सफेद मक्खी) के लिए: इमिडाक्लोप्रिड 17.8 SL (0.5 मिली/लीटर) का प्रयोग करें।\n` +
        `• नीम तेल (1500 PPM) 5 मिली/लीटर का छिड़काव प्राकृतिक रोकथाम के लिए उत्तम है।`
      : `Disease & Pest Management Guidance:\n` +
        `• If you observe spots, yellowing, or curling leaves, take a photo and upload it on our Disease Detection page (/disease-detection) for instant AI diagnosis.\n` +
        `• For fungal issues: Spray Mancozeb 75% WP @ 2g per litre of water.\n` +
        `• For sucking pests (aphids, whitefly): Use Imidacloprid 17.8% SL @ 0.5ml per litre.\n` +
        `• Organic control: Neem oil (1500 ppm) @ 5ml/litre provides excellent broad preventive control.`;
  }

  // 5. WEATHER INQUIRY
  if (query.match(/(weather|मौसम|बारिश|rain|तापमान|temperature|ठंड|गर्मी|wind|हवा)/)) {
    return isHi
      ? `मौसम आधारित खेती सलाह:\n` +
        `• मौसम पूर्वानुमान के अनुसार अपनी सिंचाई और कीटनाशक छिड़काव की योजना बनाएं।\n` +
        `• यदि बारिश की संभावना हो, तो सिंचाई और यूरिया का बुरकाव टाल दें।\n` +
        `• तेज़ हवा चलने पर ऊँची फसलों में पानी न लगाएं, वर्ना फसल गिरने (lodging) का खतरा रहता है।\n` +
        `🌤️ आज का लाइव मौसम डैशबोर्ड (/dashboard) पर देखें।`
      : `Weather-based Farming Advisory:\n` +
        `• Plan spraying and irrigation according to local weather forecasts.\n` +
        `• If rain is predicted, avoid open urea application and heavy irrigation.\n` +
        `• Avoid irrigating tall crops during high wind alerts to prevent lodging.\n` +
        `🌤️ View your farm's live weather on the Dashboard (/dashboard).`;
  }

  // 6. GOVERNMENT SCHEMES
  if (query.match(/(scheme|योजना|subsidy|सब्सिडी|pm kisan|पीएम किसान|bima|बीमा|लोन|loan|kcc)/)) {
    return isHi
      ? `प्रमुख किसान सरकारी योजनाएं:\n` +
        `1. PM-किसान सम्मान निधि: हर साल ₹6,000 (3 किस्तों में)।\n` +
        `2. PM फसल बीमा योजना (PMFBY): प्राकृतिक आपदाओं से फसल नुकसान पर सुरक्षा।\n` +
        `3. किसान क्रेडिट कार्ड (KCC): 4% ब्याज पर आसान कृषि ऋण।\n` +
        `4. कृषि यंत्रीकरण योजना: ट्रैक्टर व कृषि यंत्रों पर 40-50% सब्सिडी।\n` +
        `📋 आपके लिए पात्र योजनाएं देखने के लिए 'सरकारी योजनाएं' (/government-schemes) पेज देखें।`
      : `Key Government Agricultural Schemes:\n` +
        `1. PM-Kisan Samman Nidhi: ₹6,000/year in 3 installments.\n` +
        `2. PM Fasal Bima Yojana (PMFBY): Comprehensive crop insurance against natural calamities.\n` +
        `3. Kisan Credit Card (KCC): Low-interest agricultural loans at ~4% net rate.\n` +
        `4. Farm Mechanization Subsidy: 40-50% subsidy on tractors and farm implements.\n` +
        `📋 View your eligible schemes on the Government Schemes page (/government-schemes).`;
  }

  // 7. CROP SPECIFIC ADVICE (Search MongoDB Crop knowledge)
  try {
    const matchedCrop = await Crop.findOne({
      $or: [
        { name: new RegExp(query, "i") },
        { hindiName: new RegExp(query, "i") },
      ],
    });

    if (matchedCrop) {
      const cName = isHi ? (matchedCrop.hindiName || matchedCrop.name) : matchedCrop.name;
      return isHi
        ? `🌾 ${cName} की जानकारी:\n` +
          `• श्रेणी: ${matchedCrop.category || "अनाज"}\n` +
          `• उपयुक्त मौसम: ${matchedCrop.seasons?.join(", ") || "रबी / खरीफ"}\n` +
          `• उपयुक्त मिट्टी: ${matchedCrop.soilTypes?.join(", ") || "दोमट मिट्टी"}\n` +
          `• पानी की आवश्यकता: ${matchedCrop.waterRequirement || "मध्यम"}\n` +
          `• बुवाई का समय: ${matchedCrop.sowingInfo || "अनुकूल मौसम में"}\n` +
          `💡 विस्तृत जानकारी के लिए 'फसल सलाह' (/crop-advice) में खोजें।`
        : `🌾 Information for ${cName}:\n` +
          `• Category: ${matchedCrop.category || "Cereal"}\n` +
          `• Suitable Seasons: ${matchedCrop.seasons?.join(", ") || "Rabi / Kharif"}\n` +
          `• Soil Types: ${matchedCrop.soilTypes?.join(", ") || "Loamy Soil"}\n` +
          `• Water Requirement: ${matchedCrop.waterRequirement || "Medium"}\n` +
          `• Sowing Info: ${matchedCrop.sowingInfo || "During season onset"}\n` +
          `💡 Search the Crop Advice section (/crop-advice) for detailed profiles.`;
    }
  } catch (e) {
    // Continue to generic response
  }

  // 8. DEFAULT HELPFUL FALLBACK
  const farmerName = user?.name ? `${user.name} जी` : (isHi ? "किसान भाई" : "Farmer");
  return isHi
    ? `${farmerName}, मैं आपके इस सवाल को समझ रहा हूँ।\n` +
      `आप मुझसे इन विषयों पर सटीक सलाह ले सकते हैं:\n` +
      `• फसल चुनाव और बुवाई का समय\n` +
      `• संतुलित खाद (यूरिया, DAP, NPK) की मात्रा\n` +
      `• सिंचाई का सही समय और तरीका\n` +
      `• रोग और कीटों की रोकथाम\n` +
      `• सरकारी योजनाओं में आवेदन\n\n` +
      `कृपया अपना सवाल थोड़ा और स्पष्ट रूप से पूछें, जैसे: "गेहूँ में पहली खाद कब डालें?" या "टमाटर में झुलसा रोग का इलाज क्या है?"`
    : `${farmerName}, I understand your inquiry.\n` +
      `You can ask me specific questions on:\n` +
      `• Crop selection and sowing windows\n` +
      `• Balanced fertilizer dosage (Urea, DAP, NPK)\n` +
      `• Optimal irrigation timing\n` +
      `• Pest and disease remedies\n` +
      `• Government agricultural subsidies\n\n` +
      `Please ask a specific question, e.g., "When to apply first fertilizer in wheat?" or "How to treat blight in tomatoes?"`;
}

/**
 * Main Chat handler
 */
async function processChatMessage({ message, userId, language = "hi" }) {
  if (!message || !message.trim()) {
    throw new Error("Message is required");
  }

  // Optional: User lookup
  const User = require("../models/User");
  const user = userId ? await User.findById(userId) : null;
  const effectiveLanguage = language || user?.language || "hi";

  // Gather farmer context
  const context = userId ? await getFarmerContext(userId) : { farms: [], farmCrops: [], schemes: [] };

  // If Gemini API key is configured, use it with grounded context
  if (process.env.GEMINI_API_KEY) {
    try {
      const { GoogleGenAI } = require("@google/genai");
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

      const systemPrompt = `You are "Kisan Sahayak" (किसान सहायक), an expert agricultural scientist and friendly AI assistant for Indian farmers.
Language to respond in: ${effectiveLanguage === "hi" ? "Hindi (Devanagari script)" : "English"}.
Farmer Profile:
- Name: ${user?.name || "Farmer"}
- Active Farms: ${context.farms.map((f) => `${f.farmName} (${f.soilType} soil, ${f.waterSource})`).join("; ") || "None registered yet"}
- Active Crops: ${context.farmCrops.map((fc) => `${fc.crop?.name} (${fc.growthStage})`).join("; ") || "None registered yet"}

Provide practical, farmer-friendly, actionable agricultural advice. Keep tone respectful, warm, and encourage sustainable farming practices.`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: [
          { role: "user", parts: [{ text: `${systemPrompt}\n\nFarmer Question: ${message}` }] },
        ],
      });

      if (response && response.text) {
        return {
          reply: response.text,
          source: "gemini",
        };
      }
    } catch (apiError) {
      console.warn("Gemini API call failed, falling back to local reasoning:", apiError.message);
    }
  }

  // Local agricultural reasoning fallback
  const reply = await generateLocalResponse(message, user, context, effectiveLanguage);
  return {
    reply,
    source: "local-expert",
  };
}

module.exports = {
  processChatMessage,
  getFarmerContext,
};
