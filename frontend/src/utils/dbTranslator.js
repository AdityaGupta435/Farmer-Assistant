const DB_HI_MAP = {
  // Soil Types
  black: "काली मिट्टी",
  "black soil": "काली मिट्टी",
  clay: "चिकनी मिट्टी",
  loamy: "दोमट मिट्टी",
  sandy: "रेतीली मिट्टी",
  red: "लाल मिट्टी",
  alluvial: "जलोढ़ मिट्टी",

  // Water Sources
  rain: "बारिश",
  borewell: "बोरवेल",
  well: "कुआँ",
  canal: "नहर",
  river: "नदी",
  drip: "ड्रिप सिंचाई",
  other: "अन्य",

  // Seasons
  kharif: "खरीफ",
  rabi: "रबी",
  zaid: "जायद",

  // Crop Categories
  cereal: "अनाज",
  cereals: "अनाज",
  pulse: "दलहन",
  pulses: "दलहन",
  vegetable: "सब्जी",
  vegetables: "सब्जियां",
  fruit: "फल",
  fruits: "फल",
  oilseed: "तिलहन",
  oilseeds: "तिलहन",
  spice: "मसाला",
  spices: "मसाले",
  "cash crop": "नकदी फसल",

  // Status & Severity
  growing: "उग रही है",
  harvested: "कटाई हो चुकी",
  low: "कम",
  medium: "मध्यम",
  high: "गंभीर",
  critical: "अति गंभीर",

  // Units
  acre: "एकड़",
  hectare: "हेक्टेयर",
};

export const translateDbValue = (value, language = "hi") => {
  if (!value) return "";
  if (language !== "hi") return value;

  const key = String(value).trim().toLowerCase();
  return DB_HI_MAP[key] || value;
};