module.exports = [
  // =====================================================
  // 1. WHEAT
  // =====================================================

  {
    name: "Wheat",

    localNames: ["गेहूं", "गहू"],

    description:
      "Wheat is a major Rabi cereal crop cultivated widely under irrigated and rainfed conditions.",

    generalInformation:
      "Wheat grows best during the cool Rabi season. Timely sowing, suitable varieties, balanced nutrition and proper irrigation are important for good production.",

    category: "cereal",

    suitableSoils: [
      "loamy",
      "alluvial",
      "black",
      "clay loam",
    ],

    suitableSeasons: ["rabi"],

    suitableRegions: [
      "Maharashtra",
      "Punjab",
      "Haryana",
      "Uttar Pradesh",
      "Madhya Pradesh",
      "Rajasthan",
      "Bihar",
    ],

    temperature: {
      min: 10,
      max: 25,
    },

    rainfall: {
      min: 30,
      max: 100,
    },

    waterRequirement: "medium",

    climate:
      "Cool and relatively dry climate during growth with warmer and dry conditions during maturity.",

    sowingMonths: [10, 11, 12],

    durationDays: {
      min: 120,
      max: 150,
    },

    spacing: {
      row: 20,
      plant: 5,
      unit: "cm",
    },

    seedRate: {
      value: 40,
      unit: "kg/acre",
    },

    sowingInfo:
      "Timely sowing during the recommended Rabi window is important. Select varieties suitable for the local agro-climatic zone.",

    fertilizerInfo:
      "Use soil-test-based nutrient management. Apply nitrogen, phosphorus and potassium according to soil condition, variety and local recommendations.",

    irrigationInfo:
      "Irrigation should be scheduled according to soil moisture and crop growth stage. Critical growth stages should receive adequate moisture.",

    pestInfo:
      "Common pests may include aphids, termites and other locally prevalent insect pests.",

    diseaseInfo:
      "Important diseases include rusts, powdery mildew and other diseases depending on variety and weather.",

    preventionInfo:
      "Use quality seed, suitable varieties, timely sowing, balanced nutrition, field sanitation and regular crop monitoring.",

    expectedYield: {
      min: 10,
      max: 23,
      unit: "quintal/acre",
    },

    harvestInfo:
      "Harvest when the crop reaches physiological maturity and the grain reaches suitable moisture for harvesting and storage.",

    image: {
      url: "",
      alt: "Wheat crop growing in an agricultural field",
      searchTerm: "wheat crop India",
    },

    isActive: true,
  },

  // =====================================================
  // 2. RICE
  // =====================================================

  {
    name: "Rice",

    localNames: ["चावल", "धान", "भात"],

    description:
      "Rice is a major food grain crop grown under irrigated, rainfed lowland and other production systems.",

    generalInformation:
      "Rice requires adequate moisture and is commonly grown during the Kharif season. Production practices vary substantially between transplanted, direct-seeded and irrigated systems.",

    category: "cereal",

    suitableSoils: [
      "clay",
      "clay loam",
      "alluvial",
      "loamy",
    ],

    suitableSeasons: ["kharif"],

    suitableRegions: [
      "Maharashtra",
      "West Bengal",
      "Odisha",
      "Chhattisgarh",
      "Andhra Pradesh",
      "Telangana",
      "Karnataka",
      "Tamil Nadu",
      "Bihar",
      "Uttar Pradesh",
    ],

    temperature: {
      min: 20,
      max: 35,
    },

    rainfall: {
      min: 100,
      max: 200,
    },

    waterRequirement: "high",

    climate:
      "Warm and humid climate with adequate water availability during crop establishment and growth.",

    sowingMonths: [6, 7],

    durationDays: {
      min: 100,
      max: 160,
    },

    spacing: {
      row: 20,
      plant: 15,
      unit: "cm",
    },

    seedRate: {
      value: 8,
      unit: "kg/acre",
    },

    sowingInfo:
      "Rice may be established through transplanting or direct seeding depending on the production system, soil and water availability.",

    fertilizerInfo:
      "Apply nutrients according to soil testing and the selected rice production system. Avoid excessive nitrogen application.",

    irrigationInfo:
      "Maintain appropriate soil moisture and manage irrigation according to establishment method, soil type and crop stage.",

    pestInfo:
      "Stem borer, leaf folder, brown planthopper and other locally prevalent pests may affect rice.",

    diseaseInfo:
      "Common diseases include blast, bacterial leaf blight and sheath blight.",

    preventionInfo:
      "Use healthy seed, resistant or suitable varieties, balanced nutrition, field sanitation and regular monitoring.",

    expectedYield: {
      min: 12,
      max: 30,
      unit: "quintal/acre",
    },

    harvestInfo:
      "Harvest when grains have reached maturity and the crop shows appropriate signs of physiological maturity.",

    image: {
      url: "",
      alt: "Rice crop growing in a paddy field",
      searchTerm: "rice paddy crop India",
    },

    isActive: true,
  },

  // =====================================================
  // 3. MAIZE
  // =====================================================

  {
    name: "Maize",

    localNames: ["मक्का", "मकई"],

    description:
      "Maize is an important cereal crop used for food, feed, fodder and industrial purposes.",

    generalInformation:
      "Maize can be cultivated in different seasons depending on location and irrigation. Good soil drainage, timely sowing and balanced nutrition are important.",

    category: "cereal",

    suitableSoils: [
      "loamy",
      "sandy loam",
      "alluvial",
      "black",
    ],

    suitableSeasons: [
      "kharif",
      "rabi",
      "summer",
    ],

    suitableRegions: [
      "Maharashtra",
      "Karnataka",
      "Madhya Pradesh",
      "Bihar",
      "Telangana",
      "Andhra Pradesh",
      "Uttar Pradesh",
    ],

    temperature: {
      min: 18,
      max: 32,
    },

    rainfall: {
      min: 50,
      max: 100,
    },

    waterRequirement: "medium",

    climate:
      "Warm climate with adequate moisture during vegetative growth, flowering and grain filling.",

    sowingMonths: [
      6,
      7,
      10,
      11,
      1,
      2,
    ],

    durationDays: {
      min: 90,
      max: 140,
    },

    spacing: {
      row: 60,
      plant: 20,
      unit: "cm",
    },

    seedRate: {
      value: 8,
      unit: "kg/acre",
    },

    sowingInfo:
      "Use quality hybrid or variety suitable for the region. Maintain recommended plant population and avoid waterlogging.",

    fertilizerInfo:
      "Maize responds strongly to balanced nutrient management. Apply nutrients based on soil testing and crop requirement.",

    irrigationInfo:
      "Maintain adequate moisture during germination, flowering and grain filling. Avoid prolonged waterlogging.",

    pestInfo:
      "Fall armyworm, stem borer and other insect pests may occur depending on location and season.",

    diseaseInfo:
      "Common diseases include maize leaf blights, rusts and other fungal diseases.",

    preventionInfo:
      "Use quality seed, monitor fields regularly, maintain balanced nutrition and follow integrated pest management practices.",

    expectedYield: {
      min: 15,
      max: 30,
      unit: "quintal/acre",
    },

    harvestInfo:
      "Harvest when cobs and grains reach physiological maturity and grain moisture is suitable for harvesting and storage.",

    image: {
      url: "",
      alt: "Maize plants growing in an agricultural field",
      searchTerm: "maize corn crop India",
    },

    isActive: true,
  },

  // =====================================================
  // 4. SORGHUM
  // =====================================================

  {
    name: "Sorghum",

    localNames: ["ज्वार", "जोंधळा", "Jowar"],

    description:
      "Sorghum is an important cereal and fodder crop suitable for rainfed and semi-arid farming systems.",

    generalInformation:
      "Sorghum is relatively drought tolerant and is cultivated during both Kharif and Rabi seasons in different regions of India.",

    category: "cereal",

    suitableSoils: [
      "black",
      "medium black",
      "loamy",
      "well-drained soils",
    ],

    suitableSeasons: [
      "kharif",
      "rabi",
    ],

    suitableRegions: [
      "Maharashtra",
      "Karnataka",
      "Telangana",
      "Madhya Pradesh",
      "Rajasthan",
      "Gujarat",
    ],

    temperature: {
      min: 25,
      max: 35,
    },

    rainfall: {
      min: 40,
      max: 100,
    },

    waterRequirement: "low",

    climate:
      "Warm and relatively dry climate. Sorghum performs well under semi-arid and drought-prone conditions.",

    sowingMonths: [
      6,
      7,
      9,
      10,
    ],

    durationDays: {
      min: 100,
      max: 140,
    },

    spacing: {
      row: 45,
      plant: 15,
      unit: "cm",
    },

    seedRate: {
      value: 4,
      unit: "kg/acre",
    },

    sowingInfo:
      "For Kharif sorghum, sowing should be timed with the onset of suitable monsoon moisture. Rabi sorghum requires suitable residual soil moisture.",

    fertilizerInfo:
      "Apply balanced nutrients based on soil testing and expected yield. Nutrient management is particularly important in nutrient-deficient soils.",

    irrigationInfo:
      "Sorghum can perform under rainfed conditions but protective irrigation during moisture stress can improve productivity.",

    pestInfo:
      "Shoot fly, stem borer and other locally prevalent pests can affect sorghum.",

    diseaseInfo:
      "Grain mould, rust and other fungal diseases may occur depending on weather and crop stage.",

    preventionInfo:
      "Timely sowing, suitable varieties, balanced nutrition, crop monitoring and proper harvesting help reduce production risks.",

    expectedYield: {
      min: 5,
      max: 15,
      unit: "quintal/acre",
    },

    harvestInfo:
      "Harvest at physiological maturity. Timely harvesting and proper drying can help reduce grain mould and storage problems.",

    image: {
      url: "",
      alt: "Sorghum jowar crop growing in a farm field",
      searchTerm: "sorghum jowar crop India",
    },

    isActive: true,
  },

  // =====================================================
  // 5. PEARL MILLET
  // =====================================================

  {
    name: "Pearl Millet",

    localNames: ["बाजरा", "Bajra"],

    description:
      "Pearl millet is a hardy cereal and nutri-cereal suited to hot, dry and semi-arid environments.",

    generalInformation:
      "Pearl millet is widely cultivated as a rainfed crop and can produce grain and fodder under relatively low rainfall conditions.",

    category: "cereal",

    suitableSoils: [
      "sandy loam",
      "loam",
      "light soils",
      "well-drained soils",
    ],

    suitableSeasons: ["kharif"],

    suitableRegions: [
      "Rajasthan",
      "Maharashtra",
      "Gujarat",
      "Haryana",
      "Uttar Pradesh",
      "Madhya Pradesh",
    ],

    temperature: {
      min: 25,
      max: 40,
    },

    rainfall: {
      min: 25,
      max: 60,
    },

    waterRequirement: "low",

    climate:
      "Hot and dry climate. Pearl millet is well adapted to arid and semi-arid environments.",

    sowingMonths: [6, 7],

    durationDays: {
      min: 75,
      max: 110,
    },

    spacing: {
      row: 45,
      plant: 15,
      unit: "cm",
    },

    seedRate: {
      value: 2,
      unit: "kg/acre",
    },

    sowingInfo:
      "Sow with the onset of suitable monsoon moisture. Maintain an appropriate plant population and avoid prolonged waterlogging.",

    fertilizerInfo:
      "Apply nutrients based on soil testing and expected crop yield. Nitrogen management is important for productivity.",

    irrigationInfo:
      "Pearl millet is mainly rainfed. Protective irrigation may be useful during prolonged moisture stress where water is available.",

    pestInfo:
      "Shoot fly and other insect pests may occur. Monitor the crop regularly.",

    diseaseInfo:
      "Downy mildew, blast, rust and smut may occur under favourable conditions.",

    preventionInfo:
      "Use suitable resistant varieties, quality seed, timely sowing and regular crop monitoring.",

    expectedYield: {
      min: 5,
      max: 12,
      unit: "quintal/acre",
    },

    harvestInfo:
      "Harvest when panicles and grains reach maturity and dry the harvested produce properly before storage.",

    image: {
      url: "",
      alt: "Pearl millet bajra crop growing in a field",
      searchTerm: "pearl millet bajra crop India",
    },

    isActive: true,
  },

  // =====================================================
  // 6. FINGER MILLET
  // =====================================================

  {
    name: "Finger Millet",

    localNames: ["रागी", "नाचणी", "Mandua"],

    description:
      "Finger millet is a nutritious small millet cultivated mainly in rainfed and semi-arid farming systems.",

    generalInformation:
      "Finger millet is valued for its nutritional quality and is cultivated in several parts of India, particularly southern and central regions.",

    category: "cereal",

    suitableSoils: [
      "red loam",
      "loamy",
      "sandy loam",
      "well-drained soils",
    ],

    suitableSeasons: [
      "kharif",
      "rabi",
    ],

    suitableRegions: [
      "Karnataka",
      "Maharashtra",
      "Tamil Nadu",
      "Andhra Pradesh",
      "Telangana",
      "Odisha",
      "Uttarakhand",
    ],

    temperature: {
      min: 20,
      max: 30,
    },

    rainfall: {
      min: 50,
      max: 100,
    },

    waterRequirement: "medium",

    climate:
      "Warm climate with moderate rainfall and good drainage.",

    sowingMonths: [
      6,
      7,
      9,
      10,
    ],

    durationDays: {
      min: 100,
      max: 130,
    },

    spacing: {
      row: 30,
      plant: 10,
      unit: "cm",
    },

    seedRate: {
      value: 4,
      unit: "kg/acre",
    },

    sowingInfo:
      "Finger millet may be established through direct sowing or transplanting depending on the production system.",

    fertilizerInfo:
      "Apply nutrients according to soil testing. Organic matter and balanced fertilization support crop growth.",

    irrigationInfo:
      "Provide irrigation according to soil moisture and crop stage where irrigation is available.",

    pestInfo:
      "Insect pest pressure is generally location-specific; regular monitoring is recommended.",

    diseaseInfo:
      "Blast is an important disease of finger millet in favourable environments.",

    preventionInfo:
      "Use healthy seed, suitable varieties, field sanitation and regular monitoring for disease symptoms.",

    expectedYield: {
      min: 5,
      max: 12,
      unit: "quintal/acre",
    },

    harvestInfo:
      "Harvest when finger millet ears mature and grains attain appropriate maturity and dryness.",

    image: {
      url: "",
      alt: "Finger millet ragi crop growing in an agricultural field",
      searchTerm: "finger millet ragi crop India",
    },

    isActive: true,
  },

  // =====================================================
  // 7. FOXTAIL MILLET
  // =====================================================

  {
    name: "Foxtail Millet",

    localNames: ["कंगनी", "काकुन", "Kangni"],

    description:
      "Foxtail millet is a small millet suitable for relatively dry and rainfed farming conditions.",

    generalInformation:
      "Foxtail millet is valued as a nutri-cereal and can fit into diversified dryland farming systems.",

    category: "cereal",

    suitableSoils: [
      "red loam",
      "sandy loam",
      "loamy",
      "well-drained soils",
    ],

    suitableSeasons: ["kharif"],

    suitableRegions: [
      "Karnataka",
      "Andhra Pradesh",
      "Telangana",
      "Tamil Nadu",
      "Maharashtra",
    ],

    temperature: {
      min: 20,
      max: 32,
    },

    rainfall: {
      min: 30,
      max: 60,
    },

    waterRequirement: "low",

    climate:
      "Warm climate with moderate rainfall and good drainage.",

    sowingMonths: [6, 7],

    durationDays: {
      min: 80,
      max: 110,
    },

    spacing: {
      row: 30,
      plant: 10,
      unit: "cm",
    },

    seedRate: {
      value: 4,
      unit: "kg/acre",
    },

    sowingInfo:
      "Sow with adequate soil moisture and maintain a uniform plant population.",

    fertilizerInfo:
      "Use soil-test-based nutrient management and maintain adequate organic matter.",

    irrigationInfo:
      "Usually grown under rainfed conditions. Protective irrigation can be useful during prolonged moisture stress.",

    pestInfo:
      "Monitor for locally prevalent insect pests and manage them through integrated pest management.",

    diseaseInfo:
      "Disease incidence varies with location and weather; regular field monitoring is recommended.",

    preventionInfo:
      "Use clean seed, timely sowing, proper field sanitation and crop rotation.",

    expectedYield: {
      min: 4,
      max: 8,
      unit: "quintal/acre",
    },

    harvestInfo:
      "Harvest when the panicles mature and grains become sufficiently dry.",

    image: {
      url: "",
      alt: "Foxtail millet crop growing in an agricultural field",
      searchTerm: "foxtail millet crop India",
    },

    isActive: true,
  },

  // =====================================================
  // 8. LITTLE MILLET
  // =====================================================

  {
    name: "Little Millet",

    localNames: ["कुटकी", "समई", "Little Millet"],

    description:
      "Little millet is a small millet suitable for rainfed and dryland production systems.",

    generalInformation:
      "Little millet is a hardy nutri-cereal that can be cultivated in low-input farming systems.",

    category: "cereal",

    suitableSoils: [
      "red loam",
      "sandy loam",
      "loamy",
      "well-drained soils",
    ],

    suitableSeasons: ["kharif"],

    suitableRegions: [
      "Maharashtra",
      "Karnataka",
      "Tamil Nadu",
      "Chhattisgarh",
      "Madhya Pradesh",
      "Odisha",
    ],

    temperature: {
      min: 20,
      max: 32,
    },

    rainfall: {
      min: 30,
      max: 60,
    },

    waterRequirement: "low",

    climate:
      "Warm climate with moderate rainfall and good drainage.",

    sowingMonths: [6, 7],

    durationDays: {
      min: 80,
      max: 110,
    },

    spacing: {
      row: 30,
      plant: 10,
      unit: "cm",
    },

    seedRate: {
      value: 4,
      unit: "kg/acre",
    },

    sowingInfo:
      "Sow with adequate soil moisture and maintain a uniform plant population.",

    fertilizerInfo:
      "Apply nutrients according to soil-test results and local recommendations.",

    irrigationInfo:
      "Little millet is commonly rainfed. Provide protective irrigation where prolonged drought occurs and water is available.",

    pestInfo:
      "Monitor fields for locally prevalent insect pests.",

    diseaseInfo:
      "Disease incidence varies by location and weather conditions.",

    preventionInfo:
      "Use quality seed, timely sowing, crop rotation, field sanitation and regular monitoring.",

    expectedYield: {
      min: 3,
      max: 8,
      unit: "quintal/acre",
    },

    harvestInfo:
      "Harvest when the crop reaches maturity and grains are sufficiently dry.",

    image: {
      url: "",
      alt: "Little millet crop growing in an agricultural field",
      searchTerm: "little millet crop India",
    },

    isActive: true,
  },

  // =====================================================
  // 9. KODO MILLET
  // =====================================================

  {
    name: "Kodo Millet",

    localNames: ["कोदो", "Koden"],

    description:
      "Kodo millet is a hardy small millet cultivated mainly under rainfed conditions.",

    generalInformation:
      "Kodo millet is suitable for diversified dryland farming and is valued for its nutritional properties.",

    category: "cereal",

    suitableSoils: [
      "red soils",
      "loamy",
      "sandy loam",
      "well-drained soils",
    ],

    suitableSeasons: ["kharif"],

    suitableRegions: [
      "Madhya Pradesh",
      "Chhattisgarh",
      "Maharashtra",
      "Odisha",
      "Karnataka",
    ],

    temperature: {
      min: 20,
      max: 32,
    },

    rainfall: {
      min: 30,
      max: 70,
    },

    waterRequirement: "low",

    climate:
      "Warm climate suitable for rainfed and dryland conditions.",

    sowingMonths: [6, 7],

    durationDays: {
      min: 90,
      max: 130,
    },

    spacing: {
      row: 30,
      plant: 10,
      unit: "cm",
    },

    seedRate: {
      value: 4,
      unit: "kg/acre",
    },

    sowingInfo:
      "Sow with the onset of suitable monsoon moisture and maintain adequate plant population.",

    fertilizerInfo:
      "Use soil-test-based nutrient management and maintain soil organic matter.",

    irrigationInfo:
      "Generally cultivated under rainfed conditions. Protective irrigation may be useful during severe moisture stress.",

    pestInfo:
      "Monitor for locally prevalent insect pests.",

    diseaseInfo:
      "Disease incidence depends on local weather and crop conditions.",

    preventionInfo:
      "Use quality seed, timely sowing, field sanitation and crop rotation.",

    expectedYield: {
      min: 3,
      max: 8,
      unit: "quintal/acre",
    },

    harvestInfo:
      "Harvest when the crop reaches maturity and grains are adequately dry.",

    image: {
      url: "",
      alt: "Kodo millet crop growing in an agricultural field",
      searchTerm: "kodo millet crop India",
    },

    isActive: true,
  },

  // =====================================================
  // 10. BARNYARD MILLET
  // =====================================================

  {
    name: "Barnyard Millet",

    localNames: ["सांवा", "कुट्टू", "Jhangora"],

    description:
      "Barnyard millet is a short-duration small millet suitable for rainfed and upland conditions.",

    generalInformation:
      "Barnyard millet is valued as a nutri-cereal and can be useful in diversified low-input farming systems.",

    category: "cereal",

    suitableSoils: [
      "sandy loam",
      "loamy",
      "red soils",
      "well-drained soils",
    ],

    suitableSeasons: [
      "kharif",
      "rabi",
    ],

    suitableRegions: [
      "Uttarakhand",
      "Madhya Pradesh",
      "Chhattisgarh",
      "Tamil Nadu",
      "Karnataka",
      "Maharashtra",
    ],

    temperature: {
      min: 20,
      max: 32,
    },

    rainfall: {
      min: 30,
      max: 70,
    },

    waterRequirement: "low",

    climate:
      "Warm climate with moderate moisture and good drainage.",

    sowingMonths: [
      6,
      7,
      9,
    ],

    durationDays: {
      min: 70,
      max: 100,
    },

    spacing: {
      row: 30,
      plant: 10,
      unit: "cm",
    },

    seedRate: {
      value: 4,
      unit: "kg/acre",
    },

    sowingInfo:
      "Sow with adequate soil moisture and maintain proper plant population.",

    fertilizerInfo:
      "Apply nutrients according to soil-test results and local recommendations.",

    irrigationInfo:
      "Mostly cultivated under rainfed conditions. Provide protective irrigation during prolonged dry periods where feasible.",

    pestInfo:
      "Monitor regularly for locally prevalent pests.",

    diseaseInfo:
      "Disease incidence is generally location and weather dependent.",

    preventionInfo:
      "Use clean seed, timely sowing, crop rotation and field sanitation.",

    expectedYield: {
      min: 3,
      max: 8,
      unit: "quintal/acre",
    },

    harvestInfo:
      "Harvest when panicles mature and grains reach suitable dryness.",

    image: {
      url: "",
      alt: "Barnyard millet crop growing in an agricultural field",
      searchTerm: "barnyard millet crop India",
    },

    isActive: true,
  },

  // =====================================================
  // 11. PROSO MILLET
  // =====================================================

  {
    name: "Proso Millet",

    localNames: ["चेना", "बर्री", "Proso Millet"],

    description:
      "Proso millet is a short-duration small millet that can fit into dryland and diversified cropping systems.",

    generalInformation:
      "Proso millet is a hardy crop with relatively low water requirement and a short growing period.",

    category: "cereal",

    suitableSoils: [
      "sandy loam",
      "loamy",
      "red soils",
      "well-drained soils",
    ],

    suitableSeasons: ["kharif"],

    suitableRegions: [
      "Maharashtra",
      "Karnataka",
      "Madhya Pradesh",
      "Uttar Pradesh",
      "Tamil Nadu",
    ],

    temperature: {
      min: 20,
      max: 32,
    },

    rainfall: {
      min: 30,
      max: 60,
    },

    waterRequirement: "low",

    climate:
      "Warm climate with moderate rainfall and good drainage.",

    sowingMonths: [6, 7],

    durationDays: {
      min: 70,
      max: 100,
    },

    spacing: {
      row: 30,
      plant: 10,
      unit: "cm",
    },

    seedRate: {
      value: 4,
      unit: "kg/acre",
    },

    sowingInfo:
      "Sow when adequate soil moisture is available and maintain uniform crop establishment.",

    fertilizerInfo:
      "Use soil-test-based nutrient management and avoid excessive fertilizer use.",

    irrigationInfo:
      "Usually rainfed. Protective irrigation may help under prolonged moisture stress.",

    pestInfo:
      "Monitor for locally prevalent insect pests.",

    diseaseInfo:
      "Disease incidence depends on crop environment and local weather.",

    preventionInfo:
      "Use quality seed, crop rotation, field sanitation and regular monitoring.",

    expectedYield: {
      min: 3,
      max: 7,
      unit: "quintal/acre",
    },

    harvestInfo:
      "Harvest after panicles mature and grains become sufficiently dry.",

    image: {
      url: "",
      alt: "Proso millet crop growing in an agricultural field",
      searchTerm: "proso millet crop India",
    },

    isActive: true,
  },

  // =====================================================
  // 12. BROWNTOP MILLET
  // =====================================================

  {
    name: "Browntop Millet",

    localNames: ["कोरले", "Korle", "Browntop Millet"],

    description:
      "Browntop millet is a small millet used in diversified dryland farming systems.",

    generalInformation:
      "Browntop millet is a short-duration crop that can tolerate relatively dry conditions when established properly.",

    category: "cereal",

    suitableSoils: [
      "sandy loam",
      "red soils",
      "loamy",
      "well-drained soils",
    ],

    suitableSeasons: ["kharif"],

    suitableRegions: [
      "Karnataka",
      "Maharashtra",
      "Tamil Nadu",
      "Andhra Pradesh",
      "Telangana",
    ],

    temperature: {
      min: 20,
      max: 32,
    },

    rainfall: {
      min: 30,
      max: 60,
    },

    waterRequirement: "low",

    climate:
      "Warm climate with moderate rainfall and good drainage.",

    sowingMonths: [6, 7],

    durationDays: {
      min: 75,
      max: 100,
    },

    spacing: {
      row: 30,
      plant: 10,
      unit: "cm",
    },

    seedRate: {
      value: 4,
      unit: "kg/acre",
    },

    sowingInfo:
      "Sow with adequate soil moisture and maintain a uniform plant population.",

    fertilizerInfo:
      "Use soil-test-based nutrient management and locally recommended nutrient doses.",

    irrigationInfo:
      "Generally cultivated under rainfed conditions. Protective irrigation can be useful during prolonged drought.",

    pestInfo:
      "Monitor regularly for locally prevalent insect pests.",

    diseaseInfo:
      "Disease pressure depends on weather and location.",

    preventionInfo:
      "Use quality seed, crop rotation, proper field sanitation and regular monitoring.",

    expectedYield: {
      min: 3,
      max: 7,
      unit: "quintal/acre",
    },

    harvestInfo:
      "Harvest when the crop reaches maturity and grains are sufficiently dry.",

    image: {
      url: "",
      alt: "Browntop millet crop growing in an agricultural field",
      searchTerm: "browntop millet crop India",
    },

    isActive: true,
  },

  // =====================================================
  // 13. BARLEY
  // =====================================================

  {
    name: "Barley",

    localNames: ["जौ", "Barley"],

    description:
      "Barley is a cool-season cereal used for food, feed, malt and other purposes.",

    generalInformation:
      "Barley is primarily cultivated during the Rabi season and performs well under relatively cool and dry conditions.",

    category: "cereal",

    suitableSoils: [
      "loamy",
      "sandy loam",
      "alluvial",
      "well-drained soils",
    ],

    suitableSeasons: ["rabi"],

    suitableRegions: [
      "Rajasthan",
      "Uttar Pradesh",
      "Haryana",
      "Punjab",
      "Madhya Pradesh",
      "Bihar",
    ],

    temperature: {
      min: 10,
      max: 25,
    },

    rainfall: {
      min: 25,
      max: 75,
    },

    waterRequirement: "low",

    climate:
      "Cool and relatively dry climate.",

    sowingMonths: [10, 11],

    durationDays: {
      min: 120,
      max: 150,
    },

    spacing: {
      row: 20,
      plant: 5,
      unit: "cm",
    },

    seedRate: {
      value: 35,
      unit: "kg/acre",
    },

    sowingInfo:
      "Sow during the recommended Rabi window using a suitable variety for grain, feed or malt purpose.",

    fertilizerInfo:
      "Apply nutrients based on soil testing and intended use of the crop.",

    irrigationInfo:
      "Barley generally requires less water than wheat. Schedule irrigation according to soil moisture and crop stage.",

    pestInfo:
      "Aphids and other locally prevalent insect pests may occur.",

    diseaseInfo:
      "Rusts, smuts and other fungal diseases may occur under favourable conditions.",

    preventionInfo:
      "Use quality seed, suitable varieties, balanced nutrition and regular crop monitoring.",

    expectedYield: {
      min: 8,
      max: 18,
      unit: "quintal/acre",
    },

    harvestInfo:
      "Harvest when spikes and grains reach maturity and grain moisture is suitable for storage.",

    image: {
      url: "",
      alt: "Barley crop growing in an agricultural field",
      searchTerm: "barley crop India",
    },

    isActive: true,
  },

  // =====================================================
  // 14. OATS
  // =====================================================

  {
    name: "Oats",

    localNames: ["जई", "Jai"],

    description:
      "Oats are a cool-season cereal crop used for grain, fodder and forage production.",

    generalInformation:
      "Oats are mainly grown during the cool season and are commonly used as a forage crop in livestock systems.",

    category: "cereal",

    suitableSoils: [
      "loamy",
      "clay loam",
      "alluvial",
      "well-drained soils",
    ],

    suitableSeasons: ["rabi"],

    suitableRegions: [
      "Punjab",
      "Haryana",
      "Uttar Pradesh",
      "Rajasthan",
      "Madhya Pradesh",
      "Maharashtra",
    ],

    temperature: {
      min: 10,
      max: 25,
    },

    rainfall: {
      min: 40,
      max: 100,
    },

    waterRequirement: "medium",

    climate:
      "Cool climate with moderate moisture availability.",

    sowingMonths: [10, 11],

    durationDays: {
      min: 100,
      max: 150,
    },

    spacing: {
      row: 20,
      plant: 5,
      unit: "cm",
    },

    seedRate: {
      value: 30,
      unit: "kg/acre",
    },

    sowingInfo:
      "Sow during the suitable Rabi period using varieties recommended for grain or fodder production.",

    fertilizerInfo:
      "Apply nutrients according to soil testing and the intended fodder or grain production system.",

    irrigationInfo:
      "Maintain adequate moisture during establishment and active growth, especially under irrigated conditions.",

    pestInfo:
      "Monitor for aphids and other locally prevalent pests.",

    diseaseInfo:
      "Rusts and other fungal diseases may occur depending on weather conditions.",

    preventionInfo:
      "Use quality seed, proper field sanitation, suitable varieties and balanced nutrient management.",

    expectedYield: {
      min: 10,
      max: 25,
      unit: "quintal/acre",
    },

    harvestInfo:
      "Harvest according to intended use. For fodder, harvest at the recommended vegetative or early reproductive stage.",

    image: {
      url: "",
      alt: "Oat crop growing in an agricultural field",
      searchTerm: "oats crop India",
    },

    isActive: true,
  },

  // =====================================================
  // 15. RYE
  // =====================================================

  {
    name: "Rye",

    localNames: ["राई", "Rye"],

    description:
      "Rye is a cool-season cereal grown on a limited scale compared with wheat and barley.",

    generalInformation:
      "Rye prefers cool conditions and is more relevant to specific regions and production systems than major Indian cereals.",

    category: "cereal",

    suitableSoils: [
      "loamy",
      "sandy loam",
      "well-drained soils",
    ],

    suitableSeasons: ["rabi"],

    suitableRegions: [
      "Himachal Pradesh",
      "Uttarakhand",
      "Jammu and Kashmir",
    ],

    temperature: {
      min: 5,
      max: 20,
    },

    rainfall: {
      min: 40,
      max: 100,
    },

    waterRequirement: "medium",

    climate:
      "Cool climate with adequate moisture and good drainage.",

    sowingMonths: [10, 11],

    durationDays: {
      min: 120,
      max: 160,
    },

    spacing: {
      row: 20,
      plant: 5,
      unit: "cm",
    },

    seedRate: {
      value: 35,
      unit: "kg/acre",
    },

    sowingInfo:
      "Use locally suitable varieties and sow during the appropriate cool-season window.",

    fertilizerInfo:
      "Apply nutrients based on soil testing and local crop recommendations.",

    irrigationInfo:
      "Maintain adequate soil moisture while avoiding waterlogging.",

    pestInfo:
      "Monitor for aphids and other locally prevalent cereal pests.",

    diseaseInfo:
      "Rusts and other fungal diseases can occur under favourable conditions.",

    preventionInfo:
      "Use healthy seed, suitable varieties, crop rotation and field sanitation.",

    expectedYield: {
      min: 7,
      max: 15,
      unit: "quintal/acre",
    },

    harvestInfo:
      "Harvest at physiological maturity when grains are sufficiently dry.",

    image: {
      url: "",
      alt: "Rye crop growing in a field",
      searchTerm: "rye crop India",
    },

    isActive: true,
  },

  // =====================================================
  // 16. TRITICALE
  // =====================================================

  {
    name: "Triticale",

    localNames: ["ट्रिटिकेल", "Triticale"],

    description:
      "Triticale is a wheat-rye hybrid cereal used for grain and forage in suitable environments.",

    generalInformation:
      "Triticale is mainly relevant to specific production systems and is generally grown under cool-season conditions.",

    category: "cereal",

    suitableSoils: [
      "loamy",
      "sandy loam",
      "alluvial",
      "well-drained soils",
    ],

    suitableSeasons: ["rabi"],

    suitableRegions: [
      "Himachal Pradesh",
      "Uttarakhand",
      "Punjab",
      "Haryana",
      "Uttar Pradesh",
    ],

    temperature: {
      min: 8,
      max: 25,
    },

    rainfall: {
      min: 40,
      max: 100,
    },

    waterRequirement: "medium",

    climate:
      "Cool-season climate with adequate moisture and good drainage.",

    sowingMonths: [10, 11],

    durationDays: {
      min: 120,
      max: 160,
    },

    spacing: {
      row: 20,
      plant: 5,
      unit: "cm",
    },

    seedRate: {
      value: 40,
      unit: "kg/acre",
    },

    sowingInfo:
      "Use varieties adapted to the local environment and sow during the suitable Rabi period.",

    fertilizerInfo:
      "Use soil-test-based nutrient management and adjust fertilizer according to intended grain or forage use.",

    irrigationInfo:
      "Irrigate according to soil moisture and crop stage while avoiding excessive water.",

    pestInfo:
      "Monitor for cereal aphids and other locally prevalent pests.",

    diseaseInfo:
      "Rusts and other fungal diseases may occur.",

    preventionInfo:
      "Use healthy seed, crop rotation, suitable varieties and regular field monitoring.",

    expectedYield: {
      min: 10,
      max: 20,
      unit: "quintal/acre",
    },

    harvestInfo:
      "Harvest when grains reach physiological maturity and suitable moisture for storage.",

    image: {
      url: "",
      alt: "Triticale cereal crop growing in an agricultural field",
      searchTerm: "triticale crop India",
    },

    isActive: true,
  },

  // =====================================================
  // 17. BUCKWHEAT
  // =====================================================

  {
    name: "Buckwheat",

    localNames: ["कुट्टू", "फाफर", "Kuttu"],

    description:
      "Buckwheat is a pseudocereal crop cultivated in specific hill and upland regions.",

    generalInformation:
      "Buckwheat is not a true cereal botanically but is commonly grouped with cereal-like grain crops because of its food use.",

    category: "cereal",

    suitableSoils: [
      "sandy loam",
      "loamy",
      "well-drained soils",
    ],

    suitableSeasons: [
      "kharif",
      "rabi",
    ],

    suitableRegions: [
      "Himachal Pradesh",
      "Uttarakhand",
      "Jammu and Kashmir",
      "Arunachal Pradesh",
      "Sikkim",
    ],

    temperature: {
      min: 10,
      max: 25,
    },

    rainfall: {
      min: 40,
      max: 100,
    },

    waterRequirement: "low",

    climate:
      "Cool climate and relatively short growing season.",

    sowingMonths: [
      6,
      7,
      9,
      10,
    ],

    durationDays: {
      min: 70,
      max: 100,
    },

    spacing: {
      row: 30,
      plant: 10,
      unit: "cm",
    },

    seedRate: {
      value: 8,
      unit: "kg/acre",
    },

    sowingInfo:
      "Sow during the locally recommended season using suitable varieties and adequate soil moisture.",

    fertilizerInfo:
      "Avoid excessive nitrogen. Use soil-test-based nutrient management.",

    irrigationInfo:
      "Usually requires limited irrigation when grown under suitable rainfall conditions.",

    pestInfo:
      "Monitor for locally prevalent insect pests.",

    diseaseInfo:
      "Disease incidence varies by environment and crop season.",

    preventionInfo:
      "Use clean seed, crop rotation, proper drainage and regular monitoring.",

    expectedYield: {
      min: 4,
      max: 10,
      unit: "quintal/acre",
    },

    harvestInfo:
      "Harvest when most seeds mature and become sufficiently dry.",

    image: {
      url: "",
      alt: "Buckwheat crop growing in a field",
      searchTerm: "buckwheat crop India",
    },

    isActive: true,
  },

  // =====================================================
  // 18. AMARANTH
  // =====================================================

  {
    name: "Amaranth",

    localNames: ["राजगीरा", "रामदाना", "Rajgira"],

    description:
      "Amaranth is a grain-like crop valued for its nutritional properties and adaptability to diverse conditions.",

    generalInformation:
      "Amaranth is botanically a pseudocereal but is commonly used as a grain crop. It can be cultivated in suitable upland and hill environments.",

    category: "cereal",

    suitableSoils: [
      "loamy",
      "sandy loam",
      "red soils",
      "well-drained soils",
    ],

    suitableSeasons: [
      "kharif",
      "rabi",
    ],

    suitableRegions: [
      "Uttarakhand",
      "Himachal Pradesh",
      "Maharashtra",
      "Madhya Pradesh",
      "Rajasthan",
    ],

    temperature: {
      min: 20,
      max: 32,
    },

    rainfall: {
      min: 40,
      max: 80,
    },

    waterRequirement: "low",

    climate:
      "Warm to moderate climate with good drainage.",

    sowingMonths: [
      6,
      7,
      9,
    ],

    durationDays: {
      min: 90,
      max: 130,
    },

    spacing: {
      row: 30,
      plant: 10,
      unit: "cm",
    },

    seedRate: {
      value: 1,
      unit: "kg/acre",
    },

    sowingInfo:
      "Sow in a well-prepared seedbed with adequate moisture and maintain a uniform plant population.",

    fertilizerInfo:
      "Use soil-test-based nutrient management and avoid excessive nitrogen application.",

    irrigationInfo:
      "Provide irrigation according to soil moisture, crop stage and local rainfall.",

    pestInfo:
      "Monitor for leaf-eating insects and other locally prevalent pests.",

    diseaseInfo:
      "Disease incidence depends on weather, soil and local crop conditions.",

    preventionInfo:
      "Use clean seed, crop rotation, field sanitation and regular crop monitoring.",

    expectedYield: {
      min: 3,
      max: 8,
      unit: "quintal/acre",
    },

    harvestInfo:
      "Harvest when seed heads mature and seeds become sufficiently dry.",

    image: {
      url: "",
      alt: "Amaranth grain crop growing in an agricultural field",
      searchTerm: "amaranth grain crop India",
    },

    isActive: true,
  },

  // =====================================================
  // 19. QUINOA
  // =====================================================

  {
    name: "Quinoa",

    localNames: ["क्विनोआ", "Quinoa"],

    description:
      "Quinoa is a grain-like pseudocereal that can be cultivated in selected environments with suitable varieties.",

    generalInformation:
      "Quinoa is adapted to a range of environments but requires suitable variety selection, drainage and crop management.",

    category: "cereal",

    suitableSoils: [
      "sandy loam",
      "loamy",
      "well-drained soils",
    ],

    suitableSeasons: ["rabi"],

    suitableRegions: [
      "Rajasthan",
      "Madhya Pradesh",
      "Gujarat",
      "Himachal Pradesh",
      "Uttarakhand",
    ],

    temperature: {
      min: 8,
      max: 25,
    },

    rainfall: {
      min: 30,
      max: 70,
    },

    waterRequirement: "low",

    climate:
      "Cool to moderate climate depending on variety and production region.",

    sowingMonths: [
      10,
      11,
    ],

    durationDays: {
      min: 90,
      max: 130,
    },

    spacing: {
      row: 30,
      plant: 10,
      unit: "cm",
    },

    seedRate: {
      value: 1,
      unit: "kg/acre",
    },

    sowingInfo:
      "Select varieties adapted to the local environment and maintain a well-drained seedbed.",

    fertilizerInfo:
      "Use soil-test-based nutrient management and avoid excessive nitrogen.",

    irrigationInfo:
      "Provide limited irrigation according to soil moisture and crop stage. Avoid prolonged waterlogging.",

    pestInfo:
      "Monitor for locally prevalent insect pests and manage them through integrated practices.",

    diseaseInfo:
      "Disease incidence varies according to weather and production conditions.",

    preventionInfo:
      "Use clean seed, suitable varieties, crop rotation and proper field sanitation.",

    expectedYield: {
      min: 3,
      max: 8,
      unit: "quintal/acre",
    },

    harvestInfo:
      "Harvest when the seed heads mature and grains reach suitable dryness.",

    image: {
      url: "",
      alt: "Quinoa crop growing in an agricultural field",
      searchTerm: "quinoa crop India",
    },

    isActive: true,
  },

  // =====================================================
  // 20. FONIO
  // =====================================================

  {
    name: "Fonio",

    localNames: ["फोनियो", "Fonio"],

    description:
      "Fonio is a small-grain cereal with potential for dryland and diversified food systems.",

    generalInformation:
      "Fonio is mainly known as an African cereal and is not currently a major commercial crop in India. It is included for future crop-knowledge expansion.",

    category: "cereal",

    suitableSoils: [
      "sandy loam",
      "loamy",
      "well-drained soils",
    ],

    suitableSeasons: ["kharif"],

    suitableRegions: [
      "India - limited cultivation",
    ],

    temperature: {
      min: 20,
      max: 35,
    },

    rainfall: {
      min: 40,
      max: 80,
    },

    waterRequirement: "low",

    climate:
      "Warm climate with relatively low to moderate water requirement.",

    sowingMonths: [6, 7],

    durationDays: {
      min: 70,
      max: 100,
    },

    spacing: {
      row: 20,
      plant: 10,
      unit: "cm",
    },

    seedRate: {
      value: 2,
      unit: "kg/acre",
    },

    sowingInfo:
      "Use only regionally validated production practices where the crop is being experimentally cultivated.",

    fertilizerInfo:
      "Nutrient recommendations should be based on local trials and soil testing.",

    irrigationInfo:
      "The crop is generally associated with rainfed production systems.",

    pestInfo:
      "Local pest information should be established through region-specific trials before commercial recommendations.",

    diseaseInfo:
      "Region-specific disease information should be validated before commercial recommendations.",

    preventionInfo:
      "Use clean seed, field sanitation and regionally validated crop-management practices.",

    expectedYield: {
      min: 2,
      max: 6,
      unit: "quintal/acre",
    },

    harvestInfo:
      "Harvest after grain maturity and dry the produce adequately before storage.",

    image: {
      url: "",
      alt: "Fonio grain crop growing in an agricultural field",
      searchTerm: "fonio crop",
    },

    isActive: true,
  },

  // =====================================================
  // 21. CANARY GRASS
  // =====================================================

  {
    name: "Canary Grass",

    localNames: ["कैनरी घास", "Phalaris"],

    description:
      "Canary grass is primarily used as a forage crop in suitable cool-season production systems.",

    generalInformation:
      "Canary grass can be included in cereal-forage systems and is mainly relevant for livestock-oriented farming.",

    category: "cereal",

    suitableSoils: [
      "loamy",
      "clay loam",
      "alluvial",
      "well-drained soils",
    ],

    suitableSeasons: ["rabi"],

    suitableRegions: [
      "Punjab",
      "Haryana",
      "Uttar Pradesh",
      "Rajasthan",
      "Madhya Pradesh",
    ],

    temperature: {
      min: 8,
      max: 25,
    },

    rainfall: {
      min: 40,
      max: 100,
    },

    waterRequirement: "medium",

    climate:
      "Cool-season climate with adequate soil moisture.",

    sowingMonths: [10, 11],

    durationDays: {
      min: 90,
      max: 140,
    },

    spacing: {
      row: 20,
      plant: 5,
      unit: "cm",
    },

    seedRate: {
      value: 8,
      unit: "kg/acre",
    },

    sowingInfo:
      "Sow during the suitable Rabi period using locally recommended forage varieties.",

    fertilizerInfo:
      "Apply nutrients according to soil testing and fodder production requirements.",

    irrigationInfo:
      "Maintain adequate soil moisture during establishment and active growth.",

    pestInfo:
      "Monitor for aphids and other locally prevalent pests.",

    diseaseInfo:
      "Monitor for rusts and other fungal diseases.",

    preventionInfo:
      "Use quality seed, balanced nutrition, crop rotation and field sanitation.",

    expectedYield: {
      min: 80,
      max: 180,
      unit: "quintal/acre",
    },

    harvestInfo:
      "Harvest at the recommended forage stage to balance biomass production and feed quality.",

    image: {
      url: "",
      alt: "Canary grass Phalaris crop growing in an agricultural field",
      searchTerm: "canary grass phalaris fodder crop India",
    },

    isActive: true,
  },
];