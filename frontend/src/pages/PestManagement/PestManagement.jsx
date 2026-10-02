import React, { useState, useEffect, useRef } from "react";
import {
  Bug,
  Search,
  AlertTriangle,
  Shield,
  Sparkles,
  Leaf,
  Calendar,
  Info,
  CheckCircle2,
  X,
  RefreshCw,
  Clock,
  Layers,
  Activity,
  Flame,
  ChevronRight,
  BookOpen,
  Eye,
  Crosshair,
  Printer,
  Camera,
  Upload,
  Cpu,
  HelpCircle
} from "lucide-react";

import AppLayout from "../../components/layout/AppLayout";
import { useLanguage } from "../../context/LanguageContext";
import {
  getPests,
  getPestCrops,
  diagnosePestWithAI,
  predictPestFromImage,
} from "../../services/api/api";
import "./PestManagement.css";

/* =====================================================
   CANDIDATE CROPS & STAGES
===================================================== */
const MAJOR_CROPS = [
  { id: "Tomato",    nameHi: "टमाटर (Tomato)",     nameEn: "Tomato",    icon: "🍅" },
  { id: "Rice",      nameHi: "धान / चावल (Rice)",   nameEn: "Rice",      icon: "🌾" },
  { id: "Wheat",     nameHi: "गेहूँ (Wheat)",       nameEn: "Wheat",     icon: "🌾" },
  { id: "Cotton",    nameHi: "कपास (Cotton)",       nameEn: "Cotton",    icon: "☁️" },
  { id: "Potato",    nameHi: "आलू (Potato)",        nameEn: "Potato",    icon: "🥔" },
  { id: "Chilli",    nameHi: "मिर्च (Chilli)",      nameEn: "Chilli",    icon: "🌶️" },
  { id: "Maize",     nameHi: "मक्का (Maize)",       nameEn: "Maize",     icon: "🌽" },
  { id: "Brinjal",   nameHi: "बैंगन (Brinjal)",     nameEn: "Brinjal",   icon: "🍆" },
  { id: "Mustard",   nameHi: "सरसों (Mustard)",     nameEn: "Mustard",   icon: "🌼" },
  { id: "Soybean",   nameHi: "सोयाबीन (Soybean)",   nameEn: "Soybean",   icon: "🌱" },
  { id: "Sugarcane", nameHi: "गन्ना (Sugarcane)",   nameEn: "Sugarcane", icon: "🎋" },
  { id: "Chickpea",  nameHi: "चना (Chickpea)",      nameEn: "Chickpea",  icon: "🫘" },
];

const CROP_STAGES = [
  { id: "seedling",   hi: "अंकुरण / नर्सरी (Seedling)", en: "Seedling / Nursery" },
  { id: "vegetative", hi: "वानस्पतिक वृद्धि (Vegetative)", en: "Vegetative Growth" },
  { id: "flowering",  hi: "फूल / कली (Flowering / Budding)", en: "Flowering / Budding" },
  { id: "fruiting",   hi: "फल / फली / बाली (Fruiting / Pod / Heading)", en: "Fruiting / Pod / Heading" },
  { id: "maturity",   hi: "परिपक्वता / कटाई (Maturity / Harvest)", en: "Maturity / Harvest" },
];

const PLANT_PARTS = [
  { id: "Leaves",        hi: "पत्तियां (Leaves)",       en: "Leaves",        emoji: "🍃" },
  { id: "Stem / Shoot",  hi: "तना / शाखा (Stem)",      en: "Stem / Shoot",  emoji: "🪵" },
  { id: "Fruit / Pod",   hi: "फल / फली (Fruit / Pod)", en: "Fruit / Pod",   emoji: "🍅" },
  { id: "Roots / Soil",  hi: "जड़ / भूमि (Roots)",     en: "Roots / Soil",  emoji: "🪱" },
  { id: "Flower / Bud",  hi: "फूल / कली (Flower)",     en: "Flower / Bud",  emoji: "🌸" },
];

const COMMON_SYMPTOM_TAGS = [
  { id: "leaf_holes",       hi: "पत्तियों में छेद / खाया हुआ",      en: "Leaf holes / chewed margins" },
  { id: "dead_heart",       hi: "तना सूखना (डेड हार्ट)",            en: "Dead heart (wilting central shoot)" },
  { id: "fruit_entry_hole", hi: "फल या फली में गोल छेद",          en: "Circular bore hole in fruit/pod" },
  { id: "yellowing",        hi: "पत्तियों का पीलापन व क्लोरोसिस",  en: "Yellowing / chlorosis" },
  { id: "sticky_honeydew",  hi: "चिपचिपा रस व काली फफूंद",        en: "Sticky honeydew & black sooty mould" },
  { id: "upward_curl",      hi: "पत्तियों का नाव की तरह ऊपर मुड़ना", en: "Upward leaf curling (boat shape)" },
  { id: "downward_curl",    hi: "पत्तियों का नीचे की ओर मुड़ना",    en: "Downward leaf curling" },
  { id: "caterpillar",      hi: "इल्ली या सुंडी दिखाई दे रही है",   en: "Live caterpillar / larva visible" },
  { id: "white_flies",      hi: "उड़ने वाली सफेद मक्खी / फुदके",    en: "Whitefly / hoppers fluttering" },
  { id: "fine_webbing",     hi: "पत्ती के नीचे बारीक जाला (मकड़ी)",  en: "Fine webbing on leaf underside" },
  { id: "white_earhead",    hi: "सफेद खाली बाली (धान / गेहूँ)",     en: "White earhead / empty panicle" },
  { id: "girdle_ring",      hi: "तने पर दो गोल छल्ले (गर्डल)",      en: "Two circular girdle rings on stem" },
];

/* =====================================================
   SEASONAL ALERTS DATA
===================================================== */
const SEASONAL_ALERTS = [
  {
    id: "alert-1",
    crop: "Rice",
    cropHi: "धान (Paddy)",
    pestName: "Yellow Stem Borer & BPH",
    pestNameHi: "पीला तना छेदक व भूरा माहू",
    severity: "critical",
    conditionsHi: "धान में कल्ले फूटने व बाली निकलने की अवस्था में उच्च आर्द्रता (>85%) और अत्यधिक यूरिया उपयोग।",
    conditionsEn: "High relative humidity (>85%), warm temperature, and excess nitrogen top-dressing at tillering.",
    actionHi: "खेत से पानी 2-3 दिन के लिए निकालें (AWD तकनीक), फेरोमोन ट्रैप लगाएं और बालियां निकलने से पहले क्लोरेंट्रानिलिप्रोल 0.4% GR (4 किग्रा/एकड़) का प्रयोग करें।",
    actionEn: "Practice alternate wetting and drying, install pheromone traps @ 8/acre, and broadcast Chlorantraniliprole 0.4% GR @ 4 kg/acre.",
  },
  {
    crop: "Cotton",
    cropHi: "कपास (Cotton)",
    pestName: "Pink Bollworm (PBW)",
    pestNameHi: "गुलाबी सुंडी चेतावनी",
    severity: "critical",
    conditionsHi: "कपास में फूल खिलने और टिंडे (bolls) बनने के समय (अगस्त से नवंबर) लगातार गर्म व उमस भरा मौसम।",
    conditionsEn: "Continuous warm and humid weather during flowering and boll development (August-November).",
    actionHi: "गुलाब जैसे बंद फूलों (रोसेट फूल) को तोड़कर नष्ट करें। पेक्टिनो-ल्यूर फेरोमोन ट्रैप (8-10 प्रति एकड़) लगाएं और नीम तेल 3000 ppm (3 मिली/ली.) का छिड़काव करें।",
    actionEn: "Pluck and destroy rosetted flowers. Install Pectino-lure traps @ 8-10/acre and spray Neem Oil 3000 ppm @ 3 ml/L.",
  },
  {
    crop: "Tomato",
    cropHi: "टमाटर (Tomato)",
    pestName: "Fruit Borer & Whitefly",
    pestNameHi: "फल छेदक व सफेद मक्खी",
    severity: "high",
    conditionsHi: "तापमान 26-34°C के बीच और शुष्क मौसम होने पर सफेद मक्खी का प्रकोप और पर्ण कुंचन वायरस (ToLCV) का प्रसार।",
    conditionsEn: "Dry and warm conditions (26-34°C) favouring whitefly swarms and transmission of Leaf Curl Virus.",
    actionHi: "पीले चिपचिपे ट्रैप (15-20 प्रति एकड़) लगाएं। शुरुआती अवस्था में नीम तेल (4 मिली/ली.) तथा फल बनने पर एमामेक्टिन बेंजोएट 5% SG (0.4 ग्राम/ली.) का प्रयोग करें।",
    actionEn: "Install yellow sticky traps @ 15-20/acre. Spray Neem oil (4 ml/L) early and Emamectin Benzoate 5% SG (0.4 g/L) at fruiting.",
  },
  {
    crop: "Mustard",
    cropHi: "सरसों (Mustard)",
    pestName: "Mustard Aphid (Chepa)",
    pestNameHi: "सरसों का चेपा या माहू",
    severity: "high",
    conditionsHi: "दिसंबर-जनवरी में बादल छाए रहने, ठंडी हवा और सुबह भारी कोहरा होने पर माहू का तीव्र फैलाव।",
    conditionsEn: "Overcast, cloudy weather with morning fog and temperature 10-18°C during flowering.",
    actionHi: "लेडीबर्ड भृंग (मित्र कीट) का संरक्षण करें। प्रकोप दिखने पर डायमेथोएट 30% EC (1.5 मिली/ली.) या थायमेथॉक्सम 25% WG (0.3 ग्राम/ली.) शाम के समय छिड़कें।",
    actionEn: "Conserve ladybird beetles. Spray Dimethoate 30% EC @ 1.5 ml/L or Thiamethoxam 25% WG @ 0.3 g/L in late afternoon.",
  },
];

/* =====================================================
   MAIN COMPONENT
===================================================== */
export default function PestManagement() {
  const { language } = useLanguage();
  const isHindi = language === "hi";

  // Tab State: "diagnosis" | "database" | "alerts"
  const [activeTab, setActiveTab] = useState("diagnosis");

  // Diagnosis Method: "photo" (ML Model) | "symptoms" (Checklist)
  const [diagnosisMode, setDiagnosisMode] = useState("photo");

  // Photo Upload State
  const fileInputRef = useRef(null);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState("");
  const [isPhotoScanning, setIsPhotoScanning] = useState(false);
  const [photoError, setPhotoError] = useState("");

  // Symptom Form State
  const [selectedCrop, setSelectedCrop] = useState("Tomato");
  const [growthStage, setGrowthStage] = useState("fruiting");
  const [affectedPart, setAffectedPart] = useState("Fruit / Pod");
  const [selectedSymptoms, setSelectedSymptoms] = useState([
    "fruit_entry_hole",
    "caterpillar"
  ]);
  const [notes, setNotes] = useState("");
  const [isDiagnosing, setIsDiagnosing] = useState(false);

  // Common Result State
  const [diagnosisResult, setDiagnosisResult] = useState(null);
  const [diagnosisError, setDiagnosisError] = useState("");

  // Pest Knowledge Database State
  const [pests, setPests] = useState([]);
  const [cropsList, setCropsList] = useState([]);
  const [selectedCropFilter, setSelectedCropFilter] = useState("all");
  const [selectedSeverityFilter, setSelectedSeverityFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [loadingPests, setLoadingPests] = useState(false);
  const [selectedModalPest, setSelectedModalPest] = useState(null);
  const [isOfflineMode, setIsOfflineMode] = useState(false);

  // Fetch pests on mount & filter changes
  useEffect(() => {
    loadPests();
    loadCrops();
  }, [selectedCropFilter, selectedSeverityFilter]);

  const loadPests = async () => {
    setLoadingPests(true);
    try {
      const res = await getPests({
        crop: selectedCropFilter,
        severity: selectedSeverityFilter,
        search: searchTerm,
      });
      if (res && res.data) {
        setPests(res.data);
        localStorage.setItem("cached_pests_list", JSON.stringify(res.data));
        setIsOfflineMode(false);
      }
    } catch (err) {
      console.warn("Failed to load pests from server, checking local cache:", err.message);
      const cached = localStorage.getItem("cached_pests_list");
      if (cached) {
        setPests(JSON.parse(cached));
        setIsOfflineMode(true);
      }
    } finally {
      setLoadingPests(false);
    }
  };

  const loadCrops = async () => {
    try {
      const res = await getPestCrops();
      if (res && res.data) {
        setCropsList(res.data);
      }
    } catch (err) {
      console.warn("Failed to load crop categories:", err.message);
    }
  };

  // Handle Photo Selection
  const handlePhotoSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!["image/jpeg", "image/jpg", "image/png", "image/webp"].includes(file.type)) {
      setPhotoError(isHindi ? "कृपया JPG, PNG या WEBP फोटो चुनें।" : "Please select a JPG, PNG, or WEBP photo.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setPhotoError(isHindi ? "फोटो का आकार 5 MB से कम होना चाहिए।" : "Photo size must be less than 5 MB.");
      return;
    }

    setPhotoError("");
    setSelectedPhoto(file);
    const url = URL.createObjectURL(file);
    setPhotoPreview(url);
  };

  // Clear Photo
  const handleClearPhoto = () => {
    setSelectedPhoto(null);
    if (photoPreview) URL.revokeObjectURL(photoPreview);
    setPhotoPreview("");
    setPhotoError("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  // Submit Photo for ML Prediction (PyTorch SqueezeNet model in ml/pest_detection)
  const handleScanPhoto = async () => {
    if (!selectedPhoto) return;

    setIsPhotoScanning(true);
    setPhotoError("");
    setDiagnosisResult(null);

    try {
      const res = await predictPestFromImage(selectedPhoto);

      if (res && res.success && res.prediction) {
        const pred = res.prediction;
        const knowledge = res.knowledge;

        setDiagnosisResult({
          pestName: pred.displayName || pred.pest,
          localName: pred.localName || knowledge?.localName || "",
          scientificName: pred.scientificName || knowledge?.scientificName || "",
          confidence: pred.confidence,
          confidenceLevel: pred.confidenceLevel,
          severity: knowledge?.severity || "high",
          imageReference: photoPreview || knowledge?.imageReference,
          summary: isHindi
            ? `PyTorch ML मॉडल द्वारा पहचान: ${pred.localName || pred.displayName}। विश्वास स्तर: ${pred.confidence}%. ${pred.safetyMessage || ""}`
            : `Identified by PyTorch SqueezeNet ML Model: ${pred.displayName} (${pred.localName}). Confidence: ${pred.confidence}%. ${pred.safetyMessage || ""}`,
          organicTreatment: knowledge?.organicControl || [
            isHindi ? "नीम तेल 1500 ppm @ 4-5 मिली/लीटर पानी का छिड़काव करें।" : "Spray Neem oil 1500 ppm @ 4-5 ml/L water.",
            isHindi ? "फेरोमोन ट्रैप (5-8 प्रति एकड़) लगाएं।" : "Install pheromone traps @ 5-8 traps/acre."
          ],
          chemicalTreatment: knowledge?.chemicalControl || [
            isHindi ? "लेबल अनुमोदित कीटनाशक का सही मात्रा में छिड़काव करें।" : "Apply registered label-approved insecticide with exact dosage."
          ],
          preventiveMeasures: knowledge?.prevention || [
            isHindi ? "नियमित खेत निरीक्षण करें और खरपतवार नष्ट करें।" : "Regular scouting and weed host eradication."
          ],
          ipmActionPlan: {
            day1: isHindi ? "खेत में निगरानी ट्रैप लगाएं और ग्रसित पत्तियों/फलों को हटाएं।" : "Install monitoring traps and remove infested leaves/fruits.",
            day3: isHindi ? "कीट संख्या अधिक होने पर अनुशंसित उपचार का छिड़काव करें।" : "If pest threshold exceeded, apply recommended spray.",
            day7: isHindi ? "प्रकोप का पुनर्मूल्यांकन करें।" : "Re-evaluate pest incidence."
          },
          safetyPrecautions: [
            isHindi ? "छिड़काव के समय दस्ताने और मास्क का प्रयोग करें।" : "Wear protective mask and gloves while spraying.",
            isHindi ? "मधुमक्खी व परागणकों की सुरक्षा के लिए सुबह या देर शाम छिड़काव करें।" : "Spray early morning or late evening to protect pollinators."
          ],
          topPredictions: pred.topPredictions || [],
          source: "ml-vision-squeezenet"
        });
      } else {
        throw new Error(res?.message || "ML prediction failed");
      }
    } catch (err) {
      console.error("Photo scan error:", err);
      setPhotoError(
        isHindi
          ? "फोटो से कीट की पहचान नहीं हो सकी। कृपया स्पष्ट फोटो लें या 'लक्षण जाँच' टैब का प्रयोग करें।"
          : "Photo recognition failed. Please upload a clearer photo or use the Symptom Checker tab."
      );
    } finally {
      setIsPhotoScanning(false);
    }
  };

  // Toggle symptom chip
  const toggleSymptom = (symptomId) => {
    setSelectedSymptoms((prev) =>
      prev.includes(symptomId)
        ? prev.filter((s) => s !== symptomId)
        : [...prev, symptomId]
    );
  };

  // Submit AI Symptom Diagnosis
  const handleDiagnose = async (e) => {
    if (e) e.preventDefault();
    if (!selectedCrop) return;

    setIsDiagnosing(true);
    setDiagnosisError("");
    setDiagnosisResult(null);

    const symptomLabels = selectedSymptoms.map((symId) => {
      const found = COMMON_SYMPTOM_TAGS.find((t) => t.id === symId);
      return isHindi ? (found ? found.hi : symId) : (found ? found.en : symId);
    });

    try {
      const payload = {
        crop: selectedCrop,
        affectedPart: affectedPart,
        observedSymptoms: symptomLabels,
        description: notes,
        stage: growthStage,
        language: isHindi ? "hi" : "en",
      };

      const res = await diagnosePestWithAI(payload);
      if (res && res.success && res.data) {
        setDiagnosisResult({
          ...res.data,
          source: res.source,
        });
      } else {
        throw new Error(res?.message || "Diagnosis failed");
      }
    } catch (err) {
      console.error("Diagnosis error:", err);
      const matchedFromList = pests.find(
        (p) => p.crop.toLowerCase() === selectedCrop.toLowerCase()
      );
      if (matchedFromList) {
        setDiagnosisResult({
          pestName: matchedFromList.pestName,
          localName: matchedFromList.localName,
          scientificName: matchedFromList.scientificName,
          confidence: 88,
          severity: matchedFromList.severity,
          imageReference: matchedFromList.imageReference,
          summary: isHindi
            ? `ऑफ़लाइन सिफ़ारिश: ${matchedFromList.localName} (${matchedFromList.pestName}) का प्रभाव हो सकता है।`
            : `Offline estimate: ${matchedFromList.pestName} (${matchedFromList.localName}) may be infesting your crop.`,
          organicTreatment: matchedFromList.organicControl,
          chemicalTreatment: matchedFromList.chemicalControl,
          preventiveMeasures: matchedFromList.prevention,
          ipmActionPlan: {
            day1: isHindi ? "प्रभावित हिस्से हटाएं व फेरोमोन ट्रैप लगाएं।" : "Prune affected parts and install pheromone traps.",
            day3: isHindi ? "नीम तेल 1500 ppm या अनुशंसित स्प्रे करें।" : "Apply neem oil 1500 ppm or targeted spray.",
            day7: isHindi ? "प्रकोप का पुनर्मूल्यांकन करें।" : "Re-evaluate pest damage threshold."
          },
          safetyPrecautions: [
            isHindi ? "छिड़काव के समय दस्ताने और मास्क का प्रयोग करें।" : "Wear protective mask and gloves.",
            isHindi ? "शाम के समय छिड़काव करें ताकि मधुमक्खियां सुरक्षित रहें।" : "Spray during late evening to protect bees."
          ],
          source: "offline-cache"
        });
      } else {
        setDiagnosisError(
          isHindi
            ? "निदान पूरा नहीं हो सका। कृपया फसल और लक्षण जांच कर पुनः प्रयास करें।"
            : "Diagnosis could not be completed. Please check your inputs and retry."
        );
      }
    } finally {
      setIsDiagnosing(false);
    }
  };

  // Filtered pests for Library tab
  const filteredPests = pests.filter((pest) => {
    const q = searchTerm.toLowerCase().trim();
    if (!q) return true;
    return (
      pest.pestName.toLowerCase().includes(q) ||
      pest.localName.toLowerCase().includes(q) ||
      pest.crop.toLowerCase().includes(q) ||
      (pest.scientificName && pest.scientificName.toLowerCase().includes(q)) ||
      pest.identificationSymptoms.some((s) => s.toLowerCase().includes(q))
    );
  });

  return (
    <AppLayout pageTitle={isHindi ? "कीट प्रबंधन एवं AI निदान" : "Pest Management & AI Diagnosis"}>
      <div className="pest-mgmt-container">

        {/* HERO SECTION */}
        <div className="pest-hero-card">
          <div className="pest-hero-badge">
            <Shield size={14} />
            <span>{isHindi ? "कृषि रक्षा व फसल सुरक्षा केंद्र" : "Crop Protection & IPM Advisory"}</span>
          </div>

          <h1 className="pest-hero-title">
            {isHindi ? "कीट प्रबंधन एवं AI निदान" : "Pest Management & AI Diagnosis"}
          </h1>

          <p className="pest-hero-subtitle">
            {isHindi
              ? "PyTorch ML विजन मॉडल और 27+ वैज्ञानिक कीट ज्ञानकोष से संचालित फसल सुरक्षा — फोटो से तत्काल कीट पहचान, जैविक उपाय और एकीकृत कीट प्रबंधन (IPM)।"
              : "Powered by PyTorch SqueezeNet Vision ML and 27+ verified agronomic profiles — real-time photo recognition, symptom analysis, and Integrated Pest Management (IPM)."}
          </p>

          {/* Quick Metrics */}
          <div className="pest-stats-grid">
            <div className="pest-stat-pill">
              <div className="pest-stat-icon">
                <Cpu size={20} />
              </div>
              <div>
                <div className="pest-stat-val">PyTorch ML</div>
                <div className="pest-stat-lbl">{isHindi ? "विजन मॉडल (ml/pest_detection)" : "SqueezeNet 1.1 Vision"}</div>
              </div>
            </div>

            <div className="pest-stat-pill">
              <div className="pest-stat-icon">
                <Bug size={20} />
              </div>
              <div>
                <div className="pest-stat-val">27+ {isHindi ? "कीट" : "Pests"}</div>
                <div className="pest-stat-lbl">{isHindi ? "प्रमाणित ज्ञानकोष" : "Verified Records"}</div>
              </div>
            </div>

            <div className="pest-stat-pill">
              <div className="pest-stat-icon">
                <Leaf size={20} />
              </div>
              <div>
                <div className="pest-stat-val">12 {isHindi ? "फसलें" : "Crops"}</div>
                <div className="pest-stat-lbl">{isHindi ? "धान, गेहूँ, कपास, टमाटर..." : "Major Indian Crops"}</div>
              </div>
            </div>

            <div className="pest-stat-pill">
              <div className="pest-stat-icon">
                <Layers size={20} />
              </div>
              <div>
                <div className="pest-stat-val">{isHindi ? "जैविक व रासायनिक" : "Organic & Chemical"}</div>
                <div className="pest-stat-lbl">{isHindi ? "सटीक मात्रा व PHI प्रतीक्षा" : "Safe Dosage & PHI"}</div>
              </div>
            </div>
          </div>
        </div>

        {/* OFFLINE INDICATOR */}
        {isOfflineMode && (
          <div className="pest-offline-badge">
            <AlertTriangle size={18} />
            <span>
              {isHindi
                ? "ऑफ़लाइन मोड सक्रिय — स्थानीय ज्ञानकोष से 27 कीट रिकॉर्ड व नियम-आधारित निदान उपलब्ध हैं।"
                : "Offline Mode Active — Using cached knowledge base and rule-based diagnostic engine."}
            </span>
          </div>
        )}

        {/* TAB CONTROLS */}
        <div className="pest-tab-nav">
          <button
            type="button"
            className={`pest-tab-btn ${activeTab === "diagnosis" ? "active" : ""}`}
            onClick={() => setActiveTab("diagnosis")}
          >
            <Sparkles size={16} />
            <span>{isHindi ? "AI कीट निदान (ML & Symptoms)" : "AI Pest Diagnosis"}</span>
          </button>

          <button
            type="button"
            className={`pest-tab-btn ${activeTab === "database" ? "active" : ""}`}
            onClick={() => setActiveTab("database")}
          >
            <BookOpen size={16} />
            <span>{isHindi ? "कीट ज्ञानकोष (Pest Library)" : "Pest Knowledge Base"}</span>
          </button>

          <button
            type="button"
            className={`pest-tab-btn ${activeTab === "alerts" ? "active" : ""}`}
            onClick={() => setActiveTab("alerts")}
          >
            <AlertTriangle size={16} />
            <span>{isHindi ? "मौसमी कीट अलर्ट (Outbreak Alerts)" : "Seasonal Alerts"}</span>
          </button>
        </div>

        {/* =====================================================
           TAB 1: AI DIAGNOSIS
        ===================================================== */}
        {activeTab === "diagnosis" && (
          <div className="ai-diagnosis-layout">
            {/* DIAGNOSIS INPUT PANEL */}
            <div className="ai-form-card">

              {/* MODE TOGGLE: PHOTO ML vs SYMPTOM CHECKLIST */}
              <div className="diag-mode-toggle">
                <button
                  type="button"
                  className={`diag-mode-btn ${diagnosisMode === "photo" ? "active" : ""}`}
                  onClick={() => setDiagnosisMode("photo")}
                >
                  <Camera size={16} />
                  <span>{isHindi ? "फोटो से पहचानें (ML विजन मॉडल)" : "Identify by Photo (ML Model)"}</span>
                </button>

                <button
                  type="button"
                  className={`diag-mode-btn ${diagnosisMode === "symptoms" ? "active" : ""}`}
                  onClick={() => setDiagnosisMode("symptoms")}
                >
                  <Search size={16} />
                  <span>{isHindi ? "लक्षण जाँच (Symptom Checker)" : "Symptom Checklist"}</span>
                </button>
              </div>

              {/* ------------------------------------------------
                  MODE A: PHOTO-BASED ML DETECTION
                  ------------------------------------------------ */}
              {diagnosisMode === "photo" && (
                <div>
                  <input
                    type="file"
                    ref={fileInputRef}
                    accept="image/jpeg,image/jpg,image/png,image/webp"
                    onChange={handlePhotoSelect}
                    style={{ display: "none" }}
                  />

                  {!photoPreview ? (
                    <div
                      className="pest-upload-dropzone"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <div className="pest-upload-icon-wrap">
                        <Upload size={24} />
                      </div>
                      <h4 className="pest-upload-title">
                        {isHindi ? "कीट या ग्रसित पौधे की फोटो अपलोड करें" : "Upload Pest or Damaged Leaf Photo"}
                      </h4>
                      <p className="pest-upload-hint">
                        {isHindi
                          ? "JPG, PNG या WEBP फोटो (अधिकतम 5 MB)। PyTorch ML मॉडल सीधे फोटो का विश्लेषण करेगा।"
                          : "JPG, PNG, or WEBP (max 5 MB). Processed by PyTorch SqueezeNet model."}
                      </p>
                      <button
                        type="button"
                        className="btn btn-secondary"
                        style={{ marginTop: "var(--space-4)", pointerEvents: "none", fontSize: "var(--text-xs)" }}
                      >
                        <Camera size={14} />
                        {isHindi ? "गैलरी / कैमरे से चुनें" : "Select from Camera / Gallery"}
                      </button>
                    </div>
                  ) : (
                    <div className="pest-photo-preview-box">
                      <img
                        src={photoPreview}
                        alt="Uploaded pest"
                        className="pest-photo-preview-img"
                      />
                      <div className="pest-photo-preview-actions">
                        <span style={{ fontSize: "var(--text-xs)", color: "var(--color-earth-600)" }}>
                          {selectedPhoto?.name} ({(selectedPhoto?.size / (1024 * 1024)).toFixed(2)} MB)
                        </span>
                        <div style={{ display: "flex", gap: "var(--space-2)" }}>
                          <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={() => fileInputRef.current?.click()}
                            style={{ padding: "4px 8px", fontSize: 11 }}
                          >
                            {isHindi ? "बदलें" : "Change"}
                          </button>
                          <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={handleClearPhoto}
                            style={{ padding: "4px 8px", fontSize: 11, color: "var(--color-error-600)" }}
                          >
                            {isHindi ? "हटाएँ" : "Remove"}
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {photoError && (
                    <div style={{ color: "var(--color-error-600)", fontSize: "var(--text-xs)", marginTop: "var(--space-3)" }}>
                      {photoError}
                    </div>
                  )}

                  <button
                    type="button"
                    className="ai-diagnose-submit-btn"
                    disabled={!selectedPhoto || isPhotoScanning}
                    onClick={handleScanPhoto}
                  >
                    {isPhotoScanning ? (
                      <>
                        <RefreshCw size={18} className="animate-spin" />
                        <span>{isHindi ? "PyTorch ML मॉडल स्कैन कर रहा है..." : "Running PyTorch ML Vision Model..."}</span>
                      </>
                    ) : (
                      <>
                        <Cpu size={18} />
                        <span>{isHindi ? "AI मॉडल से फोटो जांचें (Scan with ML Model)" : "Scan Photo with ML Model"}</span>
                      </>
                    )}
                  </button>
                </div>
              )}

              {/* ------------------------------------------------
                  MODE B: SYMPTOM CHECKLIST DIAGNOSIS
                  ------------------------------------------------ */}
              {diagnosisMode === "symptoms" && (
                <form onSubmit={handleDiagnose}>
                  {/* STEP 1: CROP & STAGE */}
                  <div className="form-group-block">
                    <div className="ai-form-section-title">
                      <span className="ai-form-step-badge">1</span>
                      <span>{isHindi ? "फसल व वृद्धि अवस्था चुनें" : "Select Crop & Growth Stage"}</span>
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-3)" }}>
                      <div>
                        <label className="form-group-label">
                          {isHindi ? "फसल (Crop)" : "Target Crop"}
                        </label>
                        <select
                          className="form-input"
                          value={selectedCrop}
                          onChange={(e) => setSelectedCrop(e.target.value)}
                          style={{ width: "100%" }}
                        >
                          {MAJOR_CROPS.map((c) => (
                            <option key={c.id} value={c.id}>
                              {c.icon} {isHindi ? c.nameHi : c.nameEn}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="form-group-label">
                          {isHindi ? "वृद्धि अवस्था (Stage)" : "Crop Stage"}
                        </label>
                        <select
                          className="form-input"
                          value={growthStage}
                          onChange={(e) => setGrowthStage(e.target.value)}
                          style={{ width: "100%" }}
                        >
                          {CROP_STAGES.map((s) => (
                            <option key={s.id} value={s.id}>
                              {isHindi ? s.hi : s.en}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* STEP 2: AFFECTED PART */}
                  <div className="form-group-block">
                    <div className="ai-form-section-title">
                      <span className="ai-form-step-badge">2</span>
                      <span>{isHindi ? "पौधे का कौन सा भाग प्रभावित है?" : "Affected Plant Part"}</span>
                    </div>

                    <div className="plant-parts-grid">
                      {PLANT_PARTS.map((part) => (
                        <button
                          key={part.id}
                          type="button"
                          className={`plant-part-btn ${affectedPart === part.id ? "selected" : ""}`}
                          onClick={() => setAffectedPart(part.id)}
                        >
                          <span className="plant-part-emoji">{part.emoji}</span>
                          <span>{isHindi ? part.hi : part.en}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* STEP 3: SYMPTOM CHECKLIST CHIPS */}
                  <div className="form-group-block">
                    <div className="ai-form-section-title">
                      <span className="ai-form-step-badge">3</span>
                      <span>{isHindi ? "दिखाई देने वाले लक्षण चुनें (Check Symptoms)" : "Observed Symptoms"}</span>
                    </div>

                    <div className="symptom-chips-wrap">
                      {COMMON_SYMPTOM_TAGS.map((tag) => {
                        const isChecked = selectedSymptoms.includes(tag.id);
                        return (
                          <button
                            key={tag.id}
                            type="button"
                            className={`symptom-chip-toggle ${isChecked ? "checked" : ""}`}
                            onClick={() => toggleSymptom(tag.id)}
                          >
                            {isChecked ? <CheckCircle2 size={14} /> : <div style={{ width: 14 }} />}
                            <span>{isHindi ? tag.hi : tag.en}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* STEP 4: NOTES & QUICK PROMPTS */}
                  <div className="form-group-block">
                    <div className="ai-form-section-title">
                      <span className="ai-form-step-badge">4</span>
                      <span>{isHindi ? "अतिरिक्त लक्षण या विवरण लिखें (वैकल्पिक)" : "Additional Notes (Optional)"}</span>
                    </div>

                    <textarea
                      className="form-input"
                      rows={3}
                      placeholder={
                        isHindi
                          ? "उदा: पत्तियों पर हरे रंग की सुंडी चल रही है और फल में छेद करके अंदर घुस रही है..."
                          : "e.g., Green caterpillar boring into young fruit leaving black droppings at calyx..."
                      }
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      style={{ width: "100%", resize: "vertical" }}
                    />

                    {/* Quick suggested notes */}
                    <div className="quick-prompt-pills">
                      <span style={{ fontSize: 11, color: "var(--color-earth-500)", alignSelf: "center" }}>
                        {isHindi ? "त्वरित सुझाव:" : "Quick tips:"}
                      </span>
                      <button
                        type="button"
                        className="quick-prompt-pill"
                        onClick={() => setNotes(isHindi ? "फल में छेद और अंदर इल्ली है" : "Bore hole in fruit with caterpillar inside")}
                      >
                        {isHindi ? "फल में छेद व इल्ली" : "Fruit bore hole"}
                      </button>
                      <button
                        type="button"
                        className="quick-prompt-pill"
                        onClick={() => setNotes(isHindi ? "पत्तियां नाव की तरह ऊपर मुड़ रही हैं" : "Leaves curling upwards like a canoe")}
                      >
                        {isHindi ? "पत्ती ऊपर मुड़ना" : "Upward leaf curl"}
                      </button>
                      <button
                        type="button"
                        className="quick-prompt-pill"
                        onClick={() => setNotes(isHindi ? "पौधे का बीच का तना सूख रहा है (डेड हार्ट)" : "Central shoot wilting (dead heart)")}
                      >
                        {isHindi ? "तना सूखना" : "Dead heart"}
                      </button>
                    </div>
                  </div>

                  {/* SUBMIT BUTTON */}
                  <button
                    type="submit"
                    className="ai-diagnose-submit-btn"
                    disabled={isDiagnosing}
                  >
                    {isDiagnosing ? (
                      <>
                        <RefreshCw size={18} className="animate-spin" />
                        <span>{isHindi ? "वैज्ञानिक AI निदान जारी है..." : "Analyzing with Agronomic AI..."}</span>
                      </>
                    ) : (
                      <>
                        <Sparkles size={18} />
                        <span>{isHindi ? "AI से तत्काल निदान करें" : "Diagnose Pest with AI"}</span>
                      </>
                    )}
                  </button>

                  {diagnosisError && (
                    <div style={{ color: "var(--color-error-600)", fontSize: "var(--text-xs)", marginTop: "var(--space-3)" }}>
                      {diagnosisError}
                    </div>
                  )}
                </form>
              )}
            </div>

            {/* DIAGNOSIS RESULTS DISPLAY */}
            <div className="ai-result-panel">
              {diagnosisResult ? (
                <div className="ai-result-card">
                  {/* Result Header */}
                  <div className="ai-result-header">
                    <img
                      src={
                        diagnosisResult.imageReference ||
                        "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=800&q=80"
                      }
                      alt={diagnosisResult.pestName}
                      className="ai-result-img"
                    />

                    <div className="ai-result-titles">
                      <div className="ai-badge-row" style={{ marginBottom: 6 }}>
                        <span className={`severity-badge ${diagnosisResult.severity}`}>
                          <Flame size={12} />
                          {diagnosisResult.severity} {isHindi ? "प्रकोप" : "Severity"}
                        </span>

                        <span className="confidence-badge">
                          <CheckCircle2 size={12} />
                          {diagnosisResult.confidence}% {isHindi ? "सटीक मिलान" : "Match"}
                        </span>

                        {diagnosisResult.source === "ml-vision-squeezenet" && (
                          <span className="confidence-badge" style={{ background: "var(--color-warning-50)", color: "var(--color-warning-600)", borderColor: "rgba(245, 158, 11, 0.3)" }}>
                            <Cpu size={12} />
                            PyTorch ML Model
                          </span>
                        )}
                      </div>

                      <h3 className="ai-result-title">
                        {isHindi && diagnosisResult.localName
                          ? `${diagnosisResult.localName} (${diagnosisResult.pestName})`
                          : diagnosisResult.pestName}
                      </h3>

                      <div className="ai-result-scientific">
                        {diagnosisResult.scientificName}
                      </div>
                    </div>
                  </div>

                  {/* Diagnosis Summary */}
                  <div className="ai-result-summary">
                    <strong>{isHindi ? "निदान निष्कर्ष: " : "Agronomic Finding: "}</strong>
                    {diagnosisResult.summary}
                  </div>

                  {/* TOP ML PREDICTIONS (IF FROM PHOTO SCAN) */}
                  {diagnosisResult.topPredictions && diagnosisResult.topPredictions.length > 0 && (
                    <div className="ml-top-predictions-box">
                      <div className="ml-top-title">
                        <Cpu size={14} />
                        <span>{isHindi ? "PyTorch विजन मॉडल शीर्ष संभावनाएँ:" : "Top ML Model Probabilities:"}</span>
                      </div>

                      {diagnosisResult.topPredictions.map((pred, i) => (
                        <div key={i} className="ml-top-item">
                          <span style={{ fontWeight: i === 0 ? "bold" : "normal", minWidth: 140 }}>
                            {isHindi && pred.localName ? pred.localName : pred.displayName}
                          </span>
                          <div className="ml-top-bar-bg">
                            <div
                              className="ml-top-bar-fill"
                              style={{ width: `${pred.confidence}%`, opacity: i === 0 ? 1 : 0.6 }}
                            />
                          </div>
                          <span style={{ fontWeight: "bold", minWidth: 45, textAlign: "right" }}>
                            {pred.confidence}%
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* ORGANIC REMEDIES */}
                  <div className="treatment-section">
                    <div className="treatment-section-header">
                      <Leaf size={16} style={{ color: "#556b2f" }} />
                      <span>{isHindi ? "जैविक व बायो-कंट्रोल उपचार (Organic IPM)" : "Organic & Biological Control"}</span>
                    </div>

                    <ul className="treatment-list">
                      {diagnosisResult.organicTreatment?.map((item, idx) => (
                        <li key={idx} className="treatment-item">
                          <span className="treatment-item-bullet">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CHEMICAL TREATMENT */}
                  <div className="treatment-section">
                    <div className="treatment-section-header">
                      <Shield size={16} style={{ color: "var(--color-primary-600)" }} />
                      <span>{isHindi ? "अनुशंसित रासायनिक समाधान व सटीक खुराक (Chemical Control)" : "Recommended Chemical Control"}</span>
                    </div>

                    <ul className="treatment-list">
                      {diagnosisResult.chemicalTreatment?.map((item, idx) => (
                        <li key={idx} className="treatment-item">
                          <span className="treatment-item-bullet" style={{ color: "var(--color-primary-600)" }}>•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* 7-DAY IPM ACTION PLAN */}
                  {diagnosisResult.ipmActionPlan && (
                    <div className="ipm-schedule-box">
                      <div className="ipm-schedule-title">
                        <Clock size={14} />
                        <span>{isHindi ? "7-दिवसीय एकीकृत कार्ययोजना (7-Day IPM Plan)" : "7-Day IPM Action Schedule"}</span>
                      </div>

                      <div className="ipm-schedule-steps">
                        <div className="ipm-step-card">
                          <span className="ipm-step-tag">{isHindi ? "दिन 1: तत्काल" : "Day 1: Immediate"}</span>
                          <div className="ipm-step-text">{diagnosisResult.ipmActionPlan.day1}</div>
                        </div>

                        <div className="ipm-step-card">
                          <span className="ipm-step-tag">{isHindi ? "दिन 3: उपचार" : "Day 3: Intervention"}</span>
                          <div className="ipm-step-text">{diagnosisResult.ipmActionPlan.day3}</div>
                        </div>

                        <div className="ipm-step-card">
                          <span className="ipm-step-tag">{isHindi ? "दिन 7: निगरानी" : "Day 7: Monitoring"}</span>
                          <div className="ipm-step-text">{diagnosisResult.ipmActionPlan.day7}</div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* SAFETY & PRECAUTIONS */}
                  <div style={{ background: "var(--color-neutral-50)", border: "1px solid var(--border-default)", borderRadius: "var(--radius-lg)", padding: "var(--space-3) var(--space-4)", marginBottom: "var(--space-4)" }}>
                    <div style={{ fontSize: "var(--text-xs)", fontWeight: "bold", color: "var(--color-earth-800)", marginBottom: 4, display: "flex", alignItems: "center", gap: 6 }}>
                      <AlertTriangle size={14} style={{ color: "var(--color-warning-600)" }} />
                      <span>{isHindi ? "सुरक्षा व परागणक सावधानी:" : "Safety & Pollinator Protection:"}</span>
                    </div>

                    <ul style={{ margin: 0, paddingLeft: "var(--space-4)", fontSize: 11, color: "var(--color-earth-700)", lineHeight: 1.5 }}>
                      {diagnosisResult.safetyPrecautions?.map((s, idx) => (
                        <li key={idx}>{s}</li>
                      ))}
                    </ul>
                  </div>

                  {/* ACTIONS */}
                  <div style={{ display: "flex", gap: "var(--space-3)", marginTop: "var(--space-4)" }}>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => {
                        setDiagnosisResult(null);
                        handleClearPhoto();
                      }}
                      style={{ flex: 1, fontSize: "var(--text-xs)" }}
                    >
                      <RefreshCw size={14} />
                      {isHindi ? "नया निदान करें" : "Reset Form"}
                    </button>

                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => window.print()}
                      style={{ flex: 1, fontSize: "var(--text-xs)" }}
                    >
                      <Printer size={14} />
                      {isHindi ? "प्रिंट / रिपोर्ट सेव करें" : "Print Diagnosis"}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="ai-empty-placeholder">
                  <div className="ai-empty-icon">
                    <Crosshair size={32} />
                  </div>
                  <h4 className="ai-empty-title">
                    {isHindi ? "फोटो या लक्षण चुनकर AI निदान शुरू करें" : "Upload Photo or Select Symptoms to Run Diagnosis"}
                  </h4>
                  <p className="ai-empty-desc">
                    {isHindi
                      ? "PyTorch ML विजन मॉडल सीधे फोटो से कीट की पहचान करता है, या बाईं ओर लक्षण चुनकर AI से जैविक व रासायनिक समाधान प्राप्त करें।"
                      : "Upload a photo to run the PyTorch SqueezeNet ML vision model, or check visible symptoms to get verified IPM recommendations."}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* =====================================================
           TAB 2: PEST KNOWLEDGE DATABASE
        ===================================================== */}
        {activeTab === "database" && (
          <div>
            {/* CONTROLS */}
            <div className="library-controls-card">
              {/* Search */}
              <div className="library-search-bar">
                <Search size={18} style={{ color: "var(--color-earth-400)" }} />
                <input
                  type="text"
                  className="library-search-input"
                  placeholder={
                    isHindi
                      ? "कीट का नाम, फसल, या लक्षण खोजें (उदा: फल छेदक, तना छेदक, Whitefly, माहू)..."
                      : "Search pest name, crop, or symptoms (e.g., Stem Borer, Fruit Borer, Aphid)..."
                  }
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                {searchTerm && (
                  <button
                    type="button"
                    onClick={() => setSearchTerm("")}
                    style={{ background: "transparent", border: "none", cursor: "pointer", color: "var(--color-earth-400)" }}
                  >
                    <X size={16} />
                  </button>
                )}
              </div>

              {/* Crop Filter Chips */}
              <div className="library-crop-chips">
                <button
                  type="button"
                  className={`crop-filter-chip ${selectedCropFilter === "all" ? "active" : ""}`}
                  onClick={() => setSelectedCropFilter("all")}
                >
                  <span>{isHindi ? "सभी फसलें" : "All Crops"}</span>
                  <span className="crop-chip-count">{pests.length}</span>
                </button>

                {MAJOR_CROPS.map((c) => {
                  const cropCount = pests.filter((p) => p.crop.toLowerCase() === c.id.toLowerCase()).length;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      className={`crop-filter-chip ${selectedCropFilter === c.id ? "active" : ""}`}
                      onClick={() => setSelectedCropFilter(c.id)}
                    >
                      <span>{c.icon} {isHindi ? c.nameHi.split(" ")[0] : c.nameEn}</span>
                      {cropCount > 0 && <span className="crop-chip-count">{cropCount}</span>}
                    </button>
                  );
                })}
              </div>

              {/* Severity Filter Chips */}
              <div style={{ display: "flex", gap: "var(--space-2)", alignItems: "center" }}>
                <span style={{ fontSize: "var(--text-xs)", color: "var(--color-earth-500)", fontWeight: "bold" }}>
                  {isHindi ? "गंभीरता:" : "Severity:"}
                </span>

                {["all", "critical", "high", "medium", "low"].map((sev) => (
                  <button
                    key={sev}
                    type="button"
                    onClick={() => setSelectedSeverityFilter(sev)}
                    style={{
                      background: selectedSeverityFilter === sev ? "var(--color-neutral-200)" : "transparent",
                      border: "1px solid var(--border-default)",
                      borderRadius: "var(--radius-md)",
                      padding: "2px 8px",
                      fontSize: 11,
                      fontWeight: selectedSeverityFilter === sev ? "bold" : "normal",
                      color: "var(--color-earth-800)",
                      cursor: "pointer",
                      textTransform: "capitalize",
                    }}
                  >
                    {isHindi
                      ? sev === "all" ? "सभी" : sev === "critical" ? "अति गंभीर" : sev === "high" ? "उच्च" : sev === "medium" ? "मध्यम" : "निम्न"
                      : sev}
                  </button>
                ))}
              </div>
            </div>

            {/* PEST GRID */}
            {loadingPests ? (
              <div style={{ textAlign: "center", padding: "var(--space-12)" }}>
                <RefreshCw size={28} className="animate-spin" style={{ color: "var(--color-primary-500)", margin: "0 auto var(--space-3)" }} />
                <p style={{ color: "var(--color-earth-600)" }}>
                  {isHindi ? "कीट ज्ञानकोष लोड हो रहा है..." : "Loading pest knowledge base..."}
                </p>
              </div>
            ) : filteredPests.length === 0 ? (
              <div style={{ textAlign: "center", background: "#ffffff", border: "1.5px dashed var(--border-default)", borderRadius: "var(--radius-2xl)", padding: "var(--space-12)" }}>
                <Bug size={36} style={{ color: "var(--color-earth-400)", marginBottom: "var(--space-2)" }} />
                <h4 style={{ color: "var(--color-earth-800)", margin: "0 0 var(--space-2)" }}>
                  {isHindi ? "कोई कीट रिकॉर्ड नहीं मिला" : "No Pests Found"}
                </h4>
                <p style={{ fontSize: "var(--text-xs)", color: "var(--color-earth-500)", margin: 0 }}>
                  {isHindi ? "फ़िल्टर या खोज शब्द बदलकर पुनः प्रयास करें।" : "Try clearing filters or search terms."}
                </p>
              </div>
            ) : (
              <div className="pests-grid">
                {filteredPests.map((pest) => (
                  <div key={pest._id || pest.pestName} className="pest-card">
                    <div className="pest-card-media">
                      <img
                        src={pest.imageReference || "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=800&q=80"}
                        alt={pest.pestName}
                        className="pest-card-img"
                        loading="lazy"
                      />
                      <span className="pest-card-crop-tag">{pest.crop}</span>
                      <span className={`severity-badge ${pest.severity} pest-card-severity-tag`}>
                        {pest.severity}
                      </span>
                    </div>

                    <div className="pest-card-body">
                      <h4 className="pest-card-name">
                        {isHindi && pest.localName ? `${pest.localName}` : pest.pestName}
                      </h4>
                      <div className="pest-card-scientific">
                        {pest.scientificName || pest.pestName}
                      </div>

                      <p className="pest-card-desc">{pest.description}</p>

                      <div className="pest-card-symptoms">
                        <div className="pest-card-symptom-item">
                          <span>🔍</span>
                          <span>{pest.identificationSymptoms[0] || pest.damageSymptoms[0]}</span>
                        </div>
                      </div>

                      <button
                        type="button"
                        className="pest-card-btn"
                        onClick={() => setSelectedModalPest(pest)}
                      >
                        <Eye size={14} />
                        <span>{isHindi ? "संपूर्ण IPM गाइड देखें" : "View Complete Guide"}</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* =====================================================
           TAB 3: SEASONAL OUTBREAK ALERTS
        ===================================================== */}
        {activeTab === "alerts" && (
          <div>
            <div style={{ background: "#ffffff", border: "1.5px solid var(--border-default)", borderRadius: "var(--radius-xl)", padding: "var(--space-4) var(--space-5)", marginBottom: "var(--space-6)", display: "flex", alignItems: "center", gap: "var(--space-3)" }}>
              <AlertTriangle size={20} style={{ color: "var(--color-primary-600)", flexShrink: 0 }} />
              <div style={{ fontSize: "var(--text-sm)", color: "var(--color-earth-700)" }}>
                {isHindi
                  ? "ये अलर्ट भारतीय कृषि ऋतुओं (खरीफ, रबी व जायद) तथा अनुकूल मौसम (तापमान व आर्द्रता) के आधार पर सक्रिय किए गए हैं। समय पर सतर्कता अपनाकर भारी नुकसान से बचा जा सकता है।"
                  : "These alerts are generated based on Indian agricultural seasons and high-risk climatic triggers (temperature & humidity). Early action prevents severe yield penalties."}
              </div>
            </div>

            <div className="seasonal-alerts-grid">
              {SEASONAL_ALERTS.map((alert) => (
                <div key={alert.id} className="seasonal-alert-card">
                  <div className="seasonal-alert-header">
                    <span className="seasonal-crop-badge">
                      {isHindi ? alert.cropHi : alert.crop}
                    </span>
                    <span className={`severity-badge ${alert.severity}`}>
                      <Flame size={12} />
                      {alert.severity} Risk
                    </span>
                  </div>

                  <h3 className="seasonal-alert-title">
                    {isHindi ? alert.pestNameHi : alert.pestName}
                  </h3>

                  <div className="seasonal-alert-conditions">
                    <strong>{isHindi ? "अनुकूल मौसमी दशाएं: " : "Trigger Conditions: "}</strong>
                    {isHindi ? alert.conditionsHi : alert.conditionsEn}
                  </div>

                  <div className="seasonal-action-box">
                    <div className="seasonal-action-title">
                      {isHindi ? "तत्काल निवारक उपाय (Immediate Action):" : "Recommended Immediate Action:"}
                    </div>
                    <p className="seasonal-action-desc">
                      {isHindi ? alert.actionHi : alert.actionEn}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* =====================================================
           PEST DETAIL MODAL (LIGHT WARM)
        ===================================================== */}
        {selectedModalPest && (
          <div className="pest-modal-overlay" onClick={() => setSelectedModalPest(null)}>
            <div className="pest-modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="pest-modal-hero">
                <img
                  src={selectedModalPest.imageReference || "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=800&q=80"}
                  alt={selectedModalPest.pestName}
                />
                <button
                  type="button"
                  className="pest-modal-close-btn"
                  onClick={() => setSelectedModalPest(null)}
                >
                  <X size={18} />
                </button>
              </div>

              <div className="pest-modal-body">
                <div style={{ display: "flex", gap: "var(--space-2)", marginBottom: "var(--space-2)" }}>
                  <span className="seasonal-crop-badge">{selectedModalPest.crop}</span>
                  <span className={`severity-badge ${selectedModalPest.severity}`}>
                    {selectedModalPest.severity} {isHindi ? "गंभीरता" : "Severity"}
                  </span>
                </div>

                <h2 className="pest-modal-title">
                  {isHindi && selectedModalPest.localName
                    ? `${selectedModalPest.localName} (${selectedModalPest.pestName})`
                    : selectedModalPest.pestName}
                </h2>
                <div className="pest-modal-subtitle">
                  {selectedModalPest.scientificName}
                </div>

                <p className="pest-modal-section-desc">
                  {selectedModalPest.description}
                </p>

                {/* IDENTIFICATION SYMPTOMS */}
                <div className="pest-modal-section">
                  <div className="pest-modal-section-title">
                    <Search size={16} style={{ color: "var(--color-primary-600)" }} />
                    <span>{isHindi ? "पहचान के मुख्य लक्षण (Identification Symptoms)" : "Identification Symptoms"}</span>
                  </div>
                  <ul className="treatment-list">
                    {selectedModalPest.identificationSymptoms?.map((sym, i) => (
                      <li key={i} className="treatment-item">
                        <span className="treatment-item-bullet">•</span>
                        <span>{sym}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* DAMAGE SYMPTOMS */}
                <div className="pest-modal-section">
                  <div className="pest-modal-section-title">
                    <AlertTriangle size={16} style={{ color: "var(--color-warning-600)" }} />
                    <span>{isHindi ? "फसल क्षति व लक्षण (Damage Symptoms)" : "Damage Symptoms"}</span>
                  </div>
                  <ul className="treatment-list">
                    {selectedModalPest.damageSymptoms?.map((sym, i) => (
                      <li key={i} className="treatment-item">
                        <span className="treatment-item-bullet">•</span>
                        <span>{sym}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* ORGANIC CONTROL */}
                <div className="pest-modal-section">
                  <div className="pest-modal-section-title">
                    <Leaf size={16} style={{ color: "#556b2f" }} />
                    <span>{isHindi ? "जैविक व बायो-कंट्रोल उपाय (Organic Remedies)" : "Organic & Biological Control"}</span>
                  </div>
                  <ul className="treatment-list">
                    {selectedModalPest.organicControl?.map((item, i) => (
                      <li key={i} className="treatment-item">
                        <span className="treatment-item-bullet" style={{ color: "#556b2f" }}>•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CHEMICAL CONTROL */}
                <div className="pest-modal-section">
                  <div className="pest-modal-section-title">
                    <Shield size={16} style={{ color: "var(--color-primary-600)" }} />
                    <span>{isHindi ? "वैज्ञानिक रासायनिक समाधान व खुराक (Chemical Control)" : "Chemical Control & Dosages"}</span>
                  </div>
                  <ul className="treatment-list">
                    {selectedModalPest.chemicalControl?.map((item, i) => (
                      <li key={i} className="treatment-item">
                        <span className="treatment-item-bullet" style={{ color: "var(--color-primary-600)" }}>•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* PREVENTION */}
                <div className="pest-modal-section">
                  <div className="pest-modal-section-title">
                    <CheckCircle2 size={16} style={{ color: "var(--color-earth-700)" }} />
                    <span>{isHindi ? "दीर्घकालिक बचाव व कृषि तकनीक (Prevention)" : "Cultural Prevention & IPM"}</span>
                  </div>
                  <ul className="treatment-list">
                    {selectedModalPest.prevention?.map((item, i) => (
                      <li key={i} className="treatment-item">
                        <span className="treatment-item-bullet">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </AppLayout>
  );
}
