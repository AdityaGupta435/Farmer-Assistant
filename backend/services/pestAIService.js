/**
 * Pest AI Diagnosis Service
 * 
 * Provides intelligent agronomic pest identification and IPM recommendation.
 * Grounded in the MongoDB Pest knowledge base.
 * 
 * Features:
 * 1. Hybrid architecture: Live Gemini API (if GEMINI_API_KEY is configured) + Grounded Local Agronomic Expert System.
 * 2. Multi-parameter matching: Crop, affected plant part, observed symptom tags, freeform notes, and growth stage.
 * 3. IPM-compliant output: Organic remedies, safe chemical control with dosages, cultural prevention, and 7-day action schedule.
 */

const Pest = require("../models/Pest");

/**
 * Normalizes text for keyword matching
 */
const normalize = (text) => (text ? text.toLowerCase().trim() : "");

/**
 * Keyword association map for agricultural symptoms to pest traits
 */
const SYMPTOM_KEYWORDS = {
  leaf_holes: ["hole", "chewed", "ragged", "windowing", "eaten", "skeletonized", "छेड़", "छेद", "काटना", "पत्ती खाना"],
  dead_heart: ["dead heart", "deadhead", "wilt", "wilted shoot", "shoot dry", "spindle", "तना सूखना", "डेड हार्ट", "मुरझाना"],
  white_earhead: ["white earhead", "empty panicle", "chaffy", "bleached", "बाली सूखना", "सफेद बाली"],
  fruit_damage: ["fruit", "pod", "boll", "tuber", "bore hole", "rotting", "frass", "फल छेदक", "फली छेदक", "सड़न", "सुंडी"],
  honeydew: ["honeydew", "sticky", "sooty", "black mould", "चिपचिपा", "काली फफूंद", "रस चूसक"],
  yellowing: ["yellow", "chlorosis", "stunting", "pale", "पीला", "पीलापन", "कमजोरी"],
  curling: ["curl", "boat shape", "inverted", "canoe", "crinkled", "मरोड़िया", "मुड़ना", "सिकुड़ना"],
  webbing: ["web", "mite", "bronze", "stippling", "dusty", "मकड़ी", "जाला", "लाल"],
  wilting: ["wilt", "dry", "drying", "drooping", "सूखना", "मुरझाना"],
  root_damage: ["root", "collar", "cut seedling", "severed", "termite", "जड़", "दीमक", "काट देना"],
};

/**
 * Rule-based expert pest diagnostic engine (zero-dependency, always reliable)
 */
function runLocalExpertDiagnosis({ crop, affectedPart, observedSymptoms = [], description = "", stage = "", language = "hi", candidatePests = [] }) {
  const isHi = language === "hi";
  const descLower = normalize(description);
  const partLower = normalize(affectedPart);
  const combinedUserText = `${descLower} ${observedSymptoms.map(normalize).join(" ")} ${partLower}`;

  if (!candidatePests || candidatePests.length === 0) {
    return {
      pestName: isHi ? "अज्ञात कीट" : "Unidentified Pest",
      localName: isHi ? "अज्ञात कीट" : "Unidentified",
      scientificName: "N/A",
      confidence: 50,
      severity: "medium",
      summary: isHi
        ? `दिए गए लक्षणों के आधार पर इस फसल के लिए कोई सटीक कीट रिकॉर्ड नहीं मिला। कृपया अपने नजदीकी कृषि विज्ञान केंद्र (KVK) से संपर्क करें।`
        : `No exact pest record found matching the symptoms for ${crop}. Please consult your local Krishi Vigyan Kendra.`,
      organicTreatment: [
        isHi ? "नीम का तेल (1500 ppm) 3-5 मिली प्रति लीटर पानी का छिड़काव करें।" : "Foliar spray of Neem Oil (1500 ppm) @ 3-5 ml/L water.",
        isHi ? "खेत में पीले और नीले चिपचिपे ट्रैप (10-15 प्रति एकड़) लगाएं।" : "Install yellow and blue sticky traps (10-15 per acre)."
      ],
      chemicalTreatment: [
        isHi ? "गंभीर प्रकोप होने पर कृषि विशेषज्ञ से संपर्क कर पंजीकृत कीटनाशक का छिड़काव करें।" : "Consult an agricultural extension officer for registered pesticide recommendations."
      ],
      preventiveMeasures: [
        isHi ? "खेत को खरपतवार मुक्त रखें।" : "Keep field borders clean of weed hosts.",
        isHi ? "संतुलित उर्वरक का प्रयोग करें (अत्यधिक यूरिया से बचें)।" : "Use balanced NPK fertilizer; avoid excess urea."
      ],
      ipmActionPlan: {
        day1: isHi ? "प्रभावित पौधों का निरीक्षण करें और कीट ट्रैप लगाएं।" : "Inspect affected plants and install monitoring traps.",
        day3: isHi ? "नीम तेल या जैविक कीटनाशक का छिड़काव करें।" : "Apply neem oil or botanical spray in late afternoon.",
        day7: isHi ? "पुनः प्रकोप की जाँच करें।" : "Re-evaluate pest incidence against economic threshold levels."
      },
      safetyPrecautions: [
        isHi ? "कीटनाशक छिड़कते समय मास्क और दस्ताने पहनें।" : "Wear protective mask, goggles, and gloves while spraying.",
        isHi ? "दोपहर की तेज धूप और हवा के विपरीत छिड़काव न करें।" : "Do not spray during peak midday heat or against wind direction."
      ]
    };
  }

  // Score candidate pests
  const scoredPests = candidatePests.map((pest) => {
    let score = 0;
    const pestNameLower = normalize(pest.pestName);
    const localNameLower = normalize(pest.localName);
    const descPestLower = normalize(pest.description);
    const identText = pest.identificationSymptoms.map(normalize).join(" ");
    const damageText = pest.damageSymptoms.map(normalize).join(" ");
    const combinedPestText = `${pestNameLower} ${localNameLower} ${descPestLower} ${identText} ${damageText}`;

    // Direct name match
    if (combinedUserText.includes(pestNameLower) || combinedUserText.includes(localNameLower)) {
      score += 40;
    }

    // Part matching
    if (partLower) {
      if (partLower.includes("fruit") || partLower.includes("pod") || partLower.includes("boll") || partLower.includes("फल") || partLower.includes("फली")) {
        if (combinedPestText.includes("fruit") || combinedPestText.includes("pod") || combinedPestText.includes("boll") || combinedPestText.includes("छेदक") || combinedPestText.includes("borer")) score += 25;
      }
      if (partLower.includes("stem") || partLower.includes("shoot") || partLower.includes("तना") || partLower.includes("शाखा")) {
        if (combinedPestText.includes("stem") || combinedPestText.includes("shoot") || combinedPestText.includes("borer") || combinedPestText.includes("dead heart") || combinedPestText.includes("तना")) score += 25;
      }
      if (partLower.includes("leaf") || partLower.includes("leaves") || partLower.includes("पत्ती")) {
        if (combinedPestText.includes("leaf") || combinedPestText.includes("miner") || combinedPestText.includes("curl") || combinedPestText.includes("aphid") || combinedPestText.includes("hopper") || combinedPestText.includes("पत्ती")) score += 20;
      }
      if (partLower.includes("root") || partLower.includes("soil") || partLower.includes("जड़")) {
        if (combinedPestText.includes("root") || combinedPestText.includes("termite") || combinedPestText.includes("cutworm") || combinedPestText.includes("दीमक")) score += 25;
      }
    }

    // Symptom tag matching
    observedSymptoms.forEach((sym) => {
      const symLow = normalize(sym);
      Object.entries(SYMPTOM_KEYWORDS).forEach(([key, words]) => {
        if (words.some((w) => symLow.includes(w))) {
          if (words.some((w) => combinedPestText.includes(w))) {
            score += 15;
          }
        }
      });
      if (combinedPestText.includes(symLow)) {
        score += 10;
      }
    });

    // Notes match
    if (descLower) {
      const words = descLower.split(/\s+/).filter((w) => w.length > 3);
      words.forEach((w) => {
        if (combinedPestText.includes(w)) {
          score += 4;
        }
      });
    }

    // Severity weighting
    if (pest.severity === "critical") score += 5;
    if (pest.severity === "high") score += 3;

    return { pest, score };
  });

  // Sort descending by match score
  scoredPests.sort((a, b) => b.score - a.score);
  const bestMatch = scoredPests[0].pest;
  const highestScore = scoredPests[0].score;

  // Calculate dynamic confidence percentage
  const confidence = Math.min(96, Math.max(68, 65 + Math.round(highestScore * 0.7)));

  return {
    pestName: bestMatch.pestName,
    localName: bestMatch.localName,
    scientificName: bestMatch.scientificName,
    confidence,
    severity: bestMatch.severity,
    matchedPestId: bestMatch._id,
    imageReference: bestMatch.imageReference || "",
    summary: isHi
      ? `पहचाना गया मुख्य कीट: ${bestMatch.localName} (${bestMatch.pestName})। यह कीट मुख्य रूप से ${crop} की फसल में ${affectedPart || "पौधे"} पर हमला करता है। इसके लक्षण: ${bestMatch.damageSymptoms[0] || bestMatch.description}`
      : `Identified Pest: ${bestMatch.pestName} (${bestMatch.localName}). Primarily infests ${crop} targeting ${affectedPart || "plant parts"}. Key symptom: ${bestMatch.damageSymptoms[0] || bestMatch.description}`,
    organicTreatment: bestMatch.organicControl && bestMatch.organicControl.length > 0
      ? bestMatch.organicControl
      : [
          isHi ? "नीम तेल 1500 ppm @ 4-5 मिली/लीटर पानी का छिड़काव करें।" : "Spray Neem oil 1500 ppm @ 4-5 ml/L water.",
          isHi ? "फेरोमोन ट्रैप (5-8 ट्रैप/एकड़) लगाएं।" : "Install pheromone traps @ 5-8 traps/acre."
        ],
    chemicalTreatment: bestMatch.chemicalControl && bestMatch.chemicalControl.length > 0
      ? bestMatch.chemicalControl
      : [
          isHi ? "लेबल अनुमोदित कीटनाशक का सही मात्रा में छिड़काव करें।" : "Apply registered label-approved insecticide with exact dosage."
        ],
    preventiveMeasures: bestMatch.prevention && bestMatch.prevention.length > 0
      ? bestMatch.prevention
      : [
          isHi ? "नियमित खेत निगरानी करें और ग्रसित हिस्सों को नष्ट करें।" : "Regular field scouting and destruction of infested plant parts."
        ],
    ipmActionPlan: {
      day1: isHi
        ? "प्रभावित पौधे के हिस्सों को एकत्रित कर नष्ट करें और निगरानी ट्रैप लगाएं।"
        : "Collect and safely dispose of damaged plant parts; install monitoring traps.",
      day3: isHi
        ? "कीट संख्या आर्थिक क्षति स्तर (ETL) पार करने पर अनुशंसित उपचार (जैविक या रासायनिक) का छिड़काव करें।"
        : "If pest density crosses ETL, execute recommended biological or targeted spray.",
      day7: isHi
        ? "कीट प्रकोप का पुनर्मूल्यांकन करें। आवश्यकतानुसार दूसरा छिड़काव बदल-बदल कर करें।"
        : "Re-evaluate pest population; rotate chemical mode of action if second spray needed."
    },
    safetyPrecautions: [
      isHi ? "कीटनाशक छिड़कते समय दस्ताने, एप्रन और सुरक्षा चश्मा अवश्य पहनें।" : "Wear complete personal protective equipment (gloves, mask, goggles) during spraying.",
      isHi ? "मधुमक्खी और परागणकों की सुरक्षा के लिए सुबह या देर शाम छिड़काव करें।" : "Spray early morning or late evening to protect bees and beneficial pollinators.",
      isHi ? "फसल कटाई से पहले प्रतीक्षा अवधि (Pre-Harvest Interval - PHI) का पालन करें।" : "Strictly observe the Pre-Harvest Interval (PHI) before picking produce."
    ]
  };
}

/**
 * Call Google Gemini API if configured
 */
async function runGeminiDiagnosis({ crop, affectedPart, observedSymptoms, description, stage, severityHint, language, candidatePests }) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;

  const candidateSummary = candidatePests.map((p) => ({
    id: p._id,
    name: p.pestName,
    localName: p.localName,
    scientific: p.scientificName,
    severity: p.severity,
    identSymptoms: p.identificationSymptoms,
    damageSymptoms: p.damageSymptoms,
    organicControl: p.organicControl,
    chemicalControl: p.chemicalControl,
    prevention: p.prevention,
  }));

  const systemPrompt = `You are a Senior Agricultural Entomologist and IPM Expert for Indian Agriculture.
The farmer is reporting pest symptoms.
Language for response: ${language === "hi" ? "Hindi (Devanagari)" : "English"}.
Farmer details:
- Crop: ${crop}
- Affected Plant Part: ${affectedPart || "Unspecified"}
- Growth Stage: ${stage || "Unspecified"}
- Observed Symptoms: ${Array.isArray(observedSymptoms) ? observedSymptoms.join(", ") : observedSymptoms || "None"}
- Additional Farmer Notes: ${description || "None"}
- Severity Indication: ${severityHint || "Not specified"}

Database Knowledge Base of pests for ${crop}:
${JSON.stringify(candidateSummary, null, 2)}

Task:
Analyze the input against the database knowledge base. Return a STRICT JSON object with the following fields:
{
  "pestName": "English name of identified pest",
  "localName": "Hindi local name",
  "scientificName": "Scientific binomial name",
  "confidence": number between 70 and 98,
  "severity": "low" | "medium" | "high" | "critical",
  "matchedPestId": "MongoDB ID string if matched from database, else null",
  "summary": "Clear, friendly explanation of why these symptoms indicate this pest in ${language === "hi" ? "Hindi" : "English"}",
  "organicTreatment": ["Actionable organic/biological steps with exact doses in ${language === "hi" ? "Hindi" : "English"}"],
  "chemicalTreatment": ["Specific registered chemicals with dose per liter and waiting period in ${language === "hi" ? "Hindi" : "English"}"],
  "preventiveMeasures": ["Cultural & preventive farm practices in ${language === "hi" ? "Hindi" : "English"}"],
  "ipmActionPlan": {
    "day1": "Immediate step for day 1 in ${language === "hi" ? "Hindi" : "English"}",
    "day3": "Follow-up step for day 3 in ${language === "hi" ? "Hindi" : "English"}",
    "day7": "Monitoring step for day 7 in ${language === "hi" ? "Hindi" : "English"}"
  },
  "safetyPrecautions": ["Farmer safety tips, PPE, pollinator protection in ${language === "hi" ? "Hindi" : "English"}"]
}
Output ONLY raw JSON. No markdown backticks, no markdown formatting.`;

  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;
    const payload = {
      contents: [
        {
          role: "user",
          parts: [{ text: systemPrompt }]
        }
      ],
      generationConfig: {
        temperature: 0.2,
        responseMimeType: "application/json"
      }
    };

    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    if (!res.ok) {
      console.warn("Gemini API HTTP Error:", res.status, res.statusText);
      return null;
    }

    const data = await res.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawText) return null;

    const parsed = JSON.parse(rawText);
    return parsed;
  } catch (err) {
    console.warn("Gemini API call failed, falling back to local expert system:", err.message);
    return null;
  }
}

/**
 * Main AI pest diagnosis entry point
 */
async function diagnosePest({ crop, affectedPart, observedSymptoms = [], description = "", stage = "", severityHint = "", language = "hi" }) {
  // Query MongoDB for candidate pests
  const filter = { isActive: true };
  if (crop && crop !== "all" && crop !== "All") {
    filter.crop = { $regex: new RegExp(`^${crop}$`, "i") };
  }

  const candidatePests = await Pest.find(filter).lean();

  // Try Gemini AI first if key exists
  let diagnosis = null;
  let source = "database-expert";

  if (process.env.GEMINI_API_KEY) {
    diagnosis = await runGeminiDiagnosis({
      crop,
      affectedPart,
      observedSymptoms,
      description,
      stage,
      severityHint,
      language,
      candidatePests
    });
    if (diagnosis) {
      source = "gemini-ai";
    }
  }

  // Fallback to grounded local expert system
  if (!diagnosis) {
    diagnosis = runLocalExpertDiagnosis({
      crop,
      affectedPart,
      observedSymptoms,
      description,
      stage,
      language,
      candidatePests
    });
    source = "database-expert";
  }

  // Attach matching pest image if available
  if (!diagnosis.imageReference && candidatePests.length > 0) {
    const matched = candidatePests.find(
      (p) =>
        (diagnosis.matchedPestId && p._id.toString() === diagnosis.matchedPestId.toString()) ||
        normalize(p.pestName) === normalize(diagnosis.pestName) ||
        normalize(p.localName) === normalize(diagnosis.localName)
    );
    if (matched && matched.imageReference) {
      diagnosis.imageReference = matched.imageReference;
    }
  }

  return {
    diagnosis,
    candidateCount: candidatePests.length,
    source
  };
}

module.exports = {
  diagnosePest,
  runLocalExpertDiagnosis
};
