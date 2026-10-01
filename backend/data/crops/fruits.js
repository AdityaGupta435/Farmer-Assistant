const fruits = [
  // =====================================================
  // 1. Mango
  // =====================================================
  {
    name: "Mango",
    localNames: ["आम", "आंबा"],
    description:
      "Mango is one of India's most important tropical fruit crops.",
    generalInformation:
      "Mango is a long-lived perennial fruit crop grown commercially in many parts of India. Different varieties are suited to different regions and markets.",
    category: "fruit",

    image: {
      url: "",
      alt: "Mango tree with fruits",
      searchTerm: "mango fruit tree India"
    },

    suitableSoils: [
      "deep well-drained loam",
      "alluvial",
      "red loam",
      "lateritic"
    ],

    suitableSeasons: ["kharif", "rabi"],

    suitableRegions: [
      "Maharashtra",
      "Uttar Pradesh",
      "Andhra Pradesh",
      "Telangana",
      "Gujarat"
    ],

    temperature: {
      min: 24,
      max: 32
    },

    rainfall: {
      min: 75,
      max: 250
    },

    waterRequirement: "medium",

    climate:
      "Warm tropical and subtropical conditions are generally suitable. A relatively dry period during flowering can support good fruit set.",

    sowingMonths: [6, 7, 8],

    durationDays: {
      min: 1095,
      max: 1825
    },

    spacing: {
      row: 1000,
      plant: 1000,
      unit: "cm"
    },

    seedRate: {
      value: null,
      unit: "plants/acre"
    },

    sowingInfo:
      "Commercial orchards are normally established using healthy grafted plants rather than seed. Planting season and spacing should follow local recommendations and variety.",

    fertilizerInfo:
      "Apply nutrients according to soil testing, tree age and local horticultural recommendations. Organic manure and balanced NPK nutrition are important.",

    irrigationInfo:
      "Young plants require regular moisture for establishment. Mature trees generally need irrigation according to soil moisture and local conditions, especially during dry periods.",

    pestInfo:
      "Mango hopper, mealybug, fruit fly and shoot/stem borers may occur.",

    diseaseInfo:
      "Powdery mildew, anthracnose and bacterial diseases may occur.",

    preventionInfo:
      "Maintain orchard sanitation, prune appropriately, use healthy planting material and monitor pests and diseases regularly.",

    expectedYield: {
      min: null,
      max: null,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest fruits at the appropriate maturity stage according to variety and market distance.",

    isActive: true
  },

  // =====================================================
  // 2. Banana
  // =====================================================
  {
    name: "Banana",
    localNames: ["केला", "केळी"],
    description:
      "Banana is an important tropical fruit crop grown throughout many parts of India.",
    generalInformation:
      "Banana is a fast-growing perennial herb cultivated commercially for fresh fruit. It requires warm conditions and adequate water.",
    category: "fruit",

    image: {
      url: "",
      alt: "Banana plants with banana bunches",
      searchTerm: "banana plantation fruit India"
    },

    suitableSoils: [
      "deep loam",
      "alluvial",
      "sandy loam",
      "well-drained clay loam"
    ],

    suitableSeasons: [
      "kharif",
      "rabi",
      "summer"
    ],

    suitableRegions: [
      "Maharashtra",
      "Tamil Nadu",
      "Karnataka",
      "Gujarat",
      "Andhra Pradesh"
    ],

    temperature: {
      min: 20,
      max: 35
    },

    rainfall: {
      min: 100,
      max: 200
    },

    waterRequirement: "very_high",

    climate:
      "Warm humid tropical conditions with adequate water are suitable.",

    sowingMonths: [6, 7, 8, 9],

    durationDays: {
      min: 270,
      max: 450
    },

    spacing: {
      row: 180,
      plant: 180,
      unit: "cm"
    },

    seedRate: {
      value: null,
      unit: "plants/acre"
    },

    sowingInfo:
      "Use healthy disease-free suckers or tissue-culture plants. Planting time and spacing should be selected according to cultivar and region.",

    fertilizerInfo:
      "Banana has high nutrient demand. Apply fertilizers according to soil testing, plant age and local banana recommendations.",

    irrigationInfo:
      "Regular irrigation is generally important because banana is sensitive to moisture stress. Drip irrigation can improve water-use efficiency.",

    pestInfo:
      "Rhizome weevil, pseudostem weevil, thrips and aphids may occur.",

    diseaseInfo:
      "Panama wilt, Sigatoka leaf diseases, bacterial wilt and viral diseases may occur.",

    preventionInfo:
      "Use disease-free planting material, maintain field sanitation, remove affected plants and follow recommended crop protection practices.",

    expectedYield: {
      min: 100,
      max: 250,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest bunches at the appropriate maturity stage depending on whether fruit is intended for local or distant markets.",

    isActive: true
  },

  // =====================================================
  // 3. Orange
  // =====================================================
  {
    name: "Orange",
    localNames: ["संतरा", "नारंगी"],
    description:
      "Orange is an important citrus fruit crop cultivated commercially in several Indian regions.",
    generalInformation:
      "Orange production depends strongly on variety, rootstock, soil and regional climate. Nagpur and adjoining regions are well known for mandarin production.",
    category: "fruit",

    image: {
      url: "",
      alt: "Orange tree with fruits",
      searchTerm: "orange mandarin fruit tree India"
    },

    suitableSoils: [
      "well-drained loam",
      "sandy loam",
      "deep alluvial"
    ],

    suitableSeasons: ["rabi", "kharif"],

    suitableRegions: [
      "Maharashtra",
      "Madhya Pradesh",
      "Rajasthan",
      "Punjab",
      "Haryana"
    ],

    temperature: {
      min: 15,
      max: 32
    },

    rainfall: {
      min: 75,
      max: 125
    },

    waterRequirement: "medium",

    climate:
      "Subtropical conditions with suitable temperature variation between growth and fruit maturation are generally favorable.",

    sowingMonths: [6, 7, 8, 9],

    durationDays: {
      min: 730,
      max: 1460
    },

    spacing: {
      row: 600,
      plant: 600,
      unit: "cm"
    },

    seedRate: {
      value: null,
      unit: "plants/acre"
    },

    sowingInfo:
      "Establish orchards using healthy, true-to-type nursery plants. Planting time and spacing should follow local citrus recommendations.",

    fertilizerInfo:
      "Apply nutrients according to soil and leaf analysis, tree age and local citrus recommendations.",

    irrigationInfo:
      "Provide irrigation according to soil moisture and local climate. Avoid prolonged waterlogging.",

    pestInfo:
      "Citrus psylla, leaf miner, aphids, mites and fruit flies may occur.",

    diseaseInfo:
      "Citrus canker, citrus decline and fungal root diseases may occur.",

    preventionInfo:
      "Use healthy planting material, maintain orchard sanitation, control vectors and monitor trees regularly.",

    expectedYield: {
      min: null,
      max: null,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest when fruits attain suitable colour, size and maturity according to variety and market requirements.",

    isActive: true
  },

  // =====================================================
  // 4. Sweet Orange
  // =====================================================
  {
    name: "Sweet Orange",
    localNames: ["मोसंबी", "मोसंबी संत्रा", "Mosambi"],
    description:
      "Sweet orange is an important citrus fruit grown commercially in several Indian states.",
    generalInformation:
      "Sweet orange is a perennial citrus crop. Proper drainage, balanced nutrition and irrigation management are important for orchard productivity.",
    category: "fruit",

    image: {
      url: "",
      alt: "Sweet orange tree with fruits",
      searchTerm: "sweet orange mosambi tree India"
    },

    suitableSoils: [
      "well-drained loam",
      "sandy loam",
      "deep alluvial"
    ],

    suitableSeasons: ["kharif", "rabi"],

    suitableRegions: [
      "Maharashtra",
      "Telangana",
      "Andhra Pradesh",
      "Madhya Pradesh",
      "Karnataka"
    ],

    temperature: {
      min: 20,
      max: 32
    },

    rainfall: {
      min: 75,
      max: 125
    },

    waterRequirement: "medium",

    climate:
      "Warm subtropical conditions with suitable moisture are generally favorable.",

    sowingMonths: [6, 7, 8, 9],

    durationDays: {
      min: 730,
      max: 1460
    },

    spacing: {
      row: 600,
      plant: 600,
      unit: "cm"
    },

    seedRate: {
      value: null,
      unit: "plants/acre"
    },

    sowingInfo:
      "Use healthy grafted or budded nursery plants. Select planting time and spacing according to local recommendations.",

    fertilizerInfo:
      "Apply nutrients based on soil testing, tree age and local citrus recommendations.",

    irrigationInfo:
      "Provide regular irrigation during dry periods while preventing waterlogging.",

    pestInfo:
      "Citrus psylla, leaf miner, aphids and mites may occur.",

    diseaseInfo:
      "Citrus canker, gummosis and root diseases may occur.",

    preventionInfo:
      "Use disease-free planting material, orchard sanitation, proper drainage and regular monitoring.",

    expectedYield: {
      min: null,
      max: null,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest mature fruits according to variety, colour and market requirements.",

    isActive: true
  },

  // =====================================================
  // 5. Guava
  // =====================================================
  {
    name: "Guava",
    localNames: ["अमरूद", "पेरू"],
    description:
      "Guava is a hardy fruit crop suitable for tropical and subtropical regions.",
    generalInformation:
      "Guava is valued for its nutritious fruit and can perform under a relatively wide range of soil conditions when drainage is adequate.",
    category: "fruit",

    image: {
      url: "",
      alt: "Guava tree with fruits",
      searchTerm: "guava fruit tree India"
    },

    suitableSoils: [
      "loam",
      "sandy loam",
      "alluvial"
    ],

    suitableSeasons: [
      "kharif",
      "rabi"
    ],

    suitableRegions: [
      "Uttar Pradesh",
      "Bihar",
      "Maharashtra",
      "Madhya Pradesh",
      "Andhra Pradesh"
    ],

    temperature: {
      min: 20,
      max: 32
    },

    rainfall: {
      min: 75,
      max: 125
    },

    waterRequirement: "medium",

    climate:
      "Tropical and subtropical conditions are suitable. Guava is relatively hardy once established.",

    sowingMonths: [6, 7, 8],

    durationDays: {
      min: 730,
      max: 1095
    },

    spacing: {
      row: 600,
      plant: 600,
      unit: "cm"
    },

    seedRate: {
      value: null,
      unit: "plants/acre"
    },

    sowingInfo:
      "Use healthy grafted or layered plants from reliable nurseries. Orchard spacing should consider variety and training system.",

    fertilizerInfo:
      "Apply organic manure and balanced nutrients according to soil testing, tree age and local recommendations.",

    irrigationInfo:
      "Provide irrigation during dry periods, particularly to young plants and during fruit development.",

    pestInfo:
      "Fruit fly, bark-eating caterpillar and scale insects may occur.",

    diseaseInfo:
      "Wilt, anthracnose and fruit rots may occur.",

    preventionInfo:
      "Maintain orchard sanitation, remove fallen and diseased fruits, use healthy planting material and monitor regularly.",

    expectedYield: {
      min: null,
      max: null,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest fruits when they reach suitable size and maturity. Handle carefully to avoid bruising.",

    isActive: true
  },

  // =====================================================
  // 6. Papaya
  // =====================================================
  {
    name: "Papaya",
    localNames: ["पपई", "पपीता"],
    description:
      "Papaya is a fast-growing tropical fruit crop cultivated widely in India.",
    generalInformation:
      "Papaya begins bearing relatively early compared with many perennial fruit crops. Good drainage and protection from strong winds are important.",
    category: "fruit",

    image: {
      url: "",
      alt: "Papaya plants with fruits",
      searchTerm: "papaya fruit plant India"
    },

    suitableSoils: [
      "sandy loam",
      "loam",
      "well-drained alluvial"
    ],

    suitableSeasons: [
      "kharif",
      "rabi"
    ],

    suitableRegions: [
      "Andhra Pradesh",
      "Gujarat",
      "Maharashtra",
      "Karnataka",
      "Tamil Nadu"
    ],

    temperature: {
      min: 21,
      max: 32
    },

    rainfall: {
      min: 100,
      max: 150
    },

    waterRequirement: "medium",

    climate:
      "Warm tropical conditions with good drainage are suitable. Papaya is sensitive to waterlogging.",

    sowingMonths: [6, 7, 9, 10],

    durationDays: {
      min: 240,
      max: 365
    },

    spacing: {
      row: 180,
      plant: 180,
      unit: "cm"
    },

    seedRate: {
      value: null,
      unit: "plants/acre"
    },

    sowingInfo:
      "Use healthy seedlings or recommended planting material. Sex expression and variety should be considered while planning the orchard.",

    fertilizerInfo:
      "Apply balanced nutrition according to soil testing and plant age. Organic manure can support soil health.",

    irrigationInfo:
      "Provide regular moisture but avoid waterlogging. Drip irrigation can be useful.",

    pestInfo:
      "Papaya mealybug, mites, aphids and fruit flies may occur.",

    diseaseInfo:
      "Papaya ringspot virus, damping-off and root rot are important concerns.",

    preventionInfo:
      "Use healthy planting material, remove infected plants where recommended, manage insect vectors and maintain field sanitation.",

    expectedYield: {
      min: 100,
      max: 250,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest fruits at mature-green or ripe stage depending on market distance and intended use.",

    isActive: true
  },

  // =====================================================
  // 7. Pomegranate
  // =====================================================
  {
    name: "Pomegranate",
    localNames: ["अनार", "डाळिंब"],
    description:
      "Pomegranate is an important commercial fruit crop suited to dry and semi-arid regions.",
    generalInformation:
      "Pomegranate is an important high-value fruit crop. It is particularly suitable for regions with a dry climate and controlled irrigation.",
    category: "fruit",

    image: {
      url: "",
      alt: "Pomegranate tree with fruits",
      searchTerm: "pomegranate fruit tree India"
    },

    suitableSoils: [
      "well-drained loam",
      "sandy loam",
      "light black soil"
    ],

    suitableSeasons: [
      "kharif",
      "rabi"
    ],

    suitableRegions: [
      "Maharashtra",
      "Karnataka",
      "Gujarat",
      "Rajasthan",
      "Madhya Pradesh"
    ],

    temperature: {
      min: 20,
      max: 35
    },

    rainfall: {
      min: 50,
      max: 100
    },

    waterRequirement: "medium",

    climate:
      "Dry and warm climate with controlled irrigation is generally favorable for quality fruit production.",

    sowingMonths: [6, 7, 8],

    durationDays: {
      min: 730,
      max: 1095
    },

    spacing: {
      row: 450,
      plant: 450,
      unit: "cm"
    },

    seedRate: {
      value: null,
      unit: "plants/acre"
    },

    sowingInfo:
      "Establish orchards using healthy grafted or rooted planting material. Training and pruning are important.",

    fertilizerInfo:
      "Use soil-test-based nutrient management and adjust fertilizer according to tree age and crop load.",

    irrigationInfo:
      "Use controlled irrigation according to soil moisture and crop stage. Drip irrigation is widely used in commercial orchards.",

    pestInfo:
      "Fruit borer, aphids, thrips and sucking pests may occur.",

    diseaseInfo:
      "Bacterial blight, wilt and fruit rot may occur.",

    preventionInfo:
      "Use healthy planting material, orchard sanitation, pruning, proper irrigation and regular disease monitoring.",

    expectedYield: {
      min: null,
      max: null,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest fruits when they attain appropriate colour, size and maturity. Avoid damaging fruit skin.",

    isActive: true
  },

  // =====================================================
  // 8. Grapes
  // =====================================================
  {
    name: "Grapes",
    localNames: ["अंगूर", "द्राक्ष"],
    description:
      "Grapes are an important commercial fruit crop grown in specialized vineyard regions.",
    generalInformation:
      "Grape cultivation requires intensive management of vines, canopy, irrigation, nutrition and disease control.",
    category: "fruit",

    image: {
      url: "",
      alt: "Grape vineyard with grape bunches",
      searchTerm: "grape vineyard India"
    },

    suitableSoils: [
      "well-drained sandy loam",
      "loam",
      "light black soil"
    ],

    suitableSeasons: [
      "rabi",
      "summer"
    ],

    suitableRegions: [
      "Maharashtra",
      "Karnataka",
      "Telangana",
      "Tamil Nadu"
    ],

    temperature: {
      min: 15,
      max: 35
    },

    rainfall: {
      min: 50,
      max: 100
    },

    waterRequirement: "high",

    climate:
      "Warm and relatively dry conditions during fruit ripening are favorable for quality grapes.",

    sowingMonths: [6, 7, 8],

    durationDays: {
      min: 365,
      max: 730
    },

    spacing: {
      row: 300,
      plant: 180,
      unit: "cm"
    },

    seedRate: {
      value: null,
      unit: "plants/acre"
    },

    sowingInfo:
      "Establish vineyards using healthy grafted or rooted plants. Training systems and pruning schedules are essential.",

    fertilizerInfo:
      "Use soil and leaf analysis with crop-stage-based nutrient management.",

    irrigationInfo:
      "Precise irrigation is important. Drip irrigation is commonly used in commercial vineyards.",

    pestInfo:
      "Mealybugs, thrips, mites and fruit flies may occur.",

    diseaseInfo:
      "Downy mildew, powdery mildew and anthracnose are important diseases.",

    preventionInfo:
      "Maintain canopy ventilation, orchard sanitation, balanced nutrition and regular disease monitoring.",

    expectedYield: {
      min: null,
      max: null,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest bunches when berries reach the required maturity, colour, sweetness and market quality.",

    isActive: true
  },

  // =====================================================
  // 9. Papaya
  // =====================================================
  {
    name: "Pineapple",
    localNames: ["अननस", "पाइनॅपल"],
    description:
      "Pineapple is a tropical fruit crop grown mainly in warm and humid regions.",
    generalInformation:
      "Pineapple is a perennial herbaceous fruit crop suited to tropical climates. It can be cultivated on suitable well-drained soils.",
    category: "fruit",

    image: {
      url: "",
      alt: "Pineapple plants with fruits",
      searchTerm: "pineapple plantation India"
    },

    suitableSoils: [
      "sandy loam",
      "lateritic",
      "well-drained loam"
    ],

    suitableSeasons: ["kharif"],

    suitableRegions: [
      "Kerala",
      "Assam",
      "Tripura",
      "West Bengal",
      "Karnataka"
    ],

    temperature: {
      min: 20,
      max: 32
    },

    rainfall: {
      min: 100,
      max: 200
    },

    waterRequirement: "medium",

    climate:
      "Warm humid tropical conditions are generally suitable.",

    sowingMonths: [6, 7, 8],

    durationDays: {
      min: 365,
      max: 540
    },

    spacing: {
      row: 60,
      plant: 30,
      unit: "cm"
    },

    seedRate: {
      value: null,
      unit: "plants/acre"
    },

    sowingInfo:
      "Use healthy slips, suckers or recommended planting material. Planting geometry depends on the production system.",

    fertilizerInfo:
      "Apply nutrients according to soil testing and local pineapple recommendations.",

    irrigationInfo:
      "Maintain adequate moisture during establishment and fruit development while avoiding waterlogging.",

    pestInfo:
      "Mealybugs, scale insects and other pests may occur.",

    diseaseInfo:
      "Heart rot, root rot and wilt may occur.",

    preventionInfo:
      "Use healthy planting material, good drainage, field sanitation and regular pest monitoring.",

    expectedYield: {
      min: 80,
      max: 180,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest fruits at appropriate maturity according to variety and market distance.",

    isActive: true
  },

  // =====================================================
  // 10. Papaya
  // =====================================================
  {
    name: "Watermelon",
    localNames: ["तरबूज", "कलिंगड"],
    description:
      "Watermelon is a warm-season fruit crop grown mainly during suitable dry and warm periods.",
    generalInformation:
      "Watermelon is a fast-growing cucurbit crop requiring warm temperatures, good drainage and adequate moisture.",
    category: "fruit",

    image: {
      url: "",
      alt: "Watermelon crop with fruits",
      searchTerm: "watermelon crop India"
    },

    suitableSoils: [
      "sandy loam",
      "loam",
      "well-drained alluvial"
    ],

    suitableSeasons: [
      "summer",
      "kharif"
    ],

    suitableRegions: [
      "Maharashtra",
      "Gujarat",
      "Karnataka",
      "Rajasthan",
      "Uttar Pradesh"
    ],

    temperature: {
      min: 24,
      max: 35
    },

    rainfall: {
      min: 40,
      max: 75
    },

    waterRequirement: "medium",

    climate:
      "Warm and relatively dry conditions during fruit maturity are generally favorable.",

    sowingMonths: [1, 2, 3, 6, 7],

    durationDays: {
      min: 70,
      max: 110
    },

    spacing: {
      row: 200,
      plant: 100,
      unit: "cm"
    },

    seedRate: {
      value: 1,
      unit: "kg/acre"
    },

    sowingInfo:
      "Direct sow seeds in prepared beds or pits. Select varieties according to season and market requirements.",

    fertilizerInfo:
      "Use balanced nutrient management based on soil testing and local recommendations.",

    irrigationInfo:
      "Maintain adequate moisture during vine growth and fruit development. Reduce irrigation appropriately near maturity according to local practice.",

    pestInfo:
      "Fruit flies, aphids, beetles and mites may occur.",

    diseaseInfo:
      "Downy mildew, powdery mildew and viral diseases may occur.",

    preventionInfo:
      "Use healthy seed, crop rotation, field sanitation, proper drainage and regular monitoring.",

    expectedYield: {
      min: 80,
      max: 180,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest when fruits reach appropriate maturity, colour and sweetness. Avoid immature harvesting.",

    isActive: true
  },

  // =====================================================
  // 11. Muskmelon
  // =====================================================
  {
    name: "Muskmelon",
    localNames: ["खरबूजा", "Kharbuja"],
    description:
      "Muskmelon is a warm-season fruit crop cultivated mainly during summer.",
    generalInformation:
      "Muskmelon requires warm conditions and good drainage. Dry weather near maturity can improve fruit quality.",
    category: "fruit",

    image: {
      url: "",
      alt: "Muskmelon crop and fruits",
      searchTerm: "muskmelon crop India"
    },

    suitableSoils: [
      "sandy loam",
      "loam",
      "well-drained alluvial"
    ],

    suitableSeasons: [
      "summer",
      "kharif"
    ],

    suitableRegions: [
      "Maharashtra",
      "Gujarat",
      "Rajasthan",
      "Uttar Pradesh",
      "Punjab"
    ],

    temperature: {
      min: 24,
      max: 35
    },

    rainfall: {
      min: 40,
      max: 75
    },

    waterRequirement: "medium",

    climate:
      "Warm and relatively dry conditions during maturity are favorable.",

    sowingMonths: [1, 2, 3, 6, 7],

    durationDays: {
      min: 70,
      max: 110
    },

    spacing: {
      row: 200,
      plant: 100,
      unit: "cm"
    },

    seedRate: {
      value: 1,
      unit: "kg/acre"
    },

    sowingInfo:
      "Direct sow seeds in suitable beds or pits. Use locally recommended hybrids or varieties.",

    fertilizerInfo:
      "Apply nutrients based on soil testing and crop requirements.",

    irrigationInfo:
      "Provide regular moisture during growth and fruit development. Avoid excess water near maturity.",

    pestInfo:
      "Fruit flies, aphids and beetles may occur.",

    diseaseInfo:
      "Powdery mildew, downy mildew and viral diseases may occur.",

    preventionInfo:
      "Use healthy seed, crop rotation, field sanitation and regular monitoring.",

    expectedYield: {
      min: 50,
      max: 120,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest fruits when they develop the appropriate aroma, colour and maturity characteristics.",

    isActive: true
  },

  // =====================================================
  // 12. Papaya
  // =====================================================
  {
    name: "Papaya Red Lady",
    localNames: ["रेड लेडी पपीता", "Red Lady"],
    description:
      "Red Lady is a commonly cultivated papaya type used in commercial fruit production.",
    generalInformation:
      "Red Lady is a commercial papaya type known for early production and attractive fruit characteristics. Local performance depends on climate and planting material.",
    category: "fruit",

    image: {
      url: "",
      alt: "Red Lady papaya fruits",
      searchTerm: "Red Lady papaya crop India"
    },

    suitableSoils: [
      "sandy loam",
      "loam",
      "well-drained soils"
    ],

    suitableSeasons: [
      "kharif",
      "rabi"
    ],

    suitableRegions: [
      "Maharashtra",
      "Gujarat",
      "Karnataka",
      "Andhra Pradesh",
      "Tamil Nadu"
    ],

    temperature: {
      min: 21,
      max: 32
    },

    rainfall: {
      min: 100,
      max: 150
    },

    waterRequirement: "medium",

    climate:
      "Warm tropical conditions with excellent drainage are preferred.",

    sowingMonths: [6, 7, 9, 10],

    durationDays: {
      min: 240,
      max: 365
    },

    spacing: {
      row: 180,
      plant: 180,
      unit: "cm"
    },

    seedRate: {
      value: null,
      unit: "plants/acre"
    },

    sowingInfo:
      "Use authentic quality seed or healthy nursery plants from a reliable source.",

    fertilizerInfo:
      "Apply balanced nutrients according to soil testing and crop stage.",

    irrigationInfo:
      "Maintain uniform moisture and avoid standing water around the root zone.",

    pestInfo:
      "Papaya mealybug, mites, aphids and fruit flies may occur.",

    diseaseInfo:
      "Papaya ringspot virus, damping-off and root diseases may occur.",

    preventionInfo:
      "Use healthy planting material, vector management, sanitation and proper drainage.",

    expectedYield: {
      min: 100,
      max: 250,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest mature-green fruits for distant markets or ripe fruits for local markets.",

    isActive: true
  },

  // =====================================================
  // 13. Sapota
  // =====================================================
  {
    name: "Sapota",
    localNames: ["चीकू", "चिक्कू", "Chikoo"],
    description:
      "Sapota is a tropical perennial fruit crop grown commercially in India.",
    generalInformation:
      "Sapota is a long-lived fruit tree suited to warm climates. It can tolerate a range of soils if drainage is adequate.",
    category: "fruit",

    image: {
      url: "",
      alt: "Sapota chikoo tree with fruits",
      searchTerm: "sapota chikoo fruit tree India"
    },

    suitableSoils: [
      "deep sandy loam",
      "loam",
      "well-drained alluvial"
    ],

    suitableSeasons: [
      "kharif",
      "rabi"
    ],

    suitableRegions: [
      "Maharashtra",
      "Gujarat",
      "Karnataka",
      "Tamil Nadu",
      "Andhra Pradesh"
    ],

    temperature: {
      min: 20,
      max: 35
    },

    rainfall: {
      min: 75,
      max: 150
    },

    waterRequirement: "medium",

    climate:
      "Warm tropical conditions are suitable for sapota production.",

    sowingMonths: [6, 7, 8],

    durationDays: {
      min: 730,
      max: 1460
    },

    spacing: {
      row: 800,
      plant: 800,
      unit: "cm"
    },

    seedRate: {
      value: null,
      unit: "plants/acre"
    },

    sowingInfo:
      "Establish orchards using healthy grafted plants from reliable nurseries.",

    fertilizerInfo:
      "Apply organic manure and balanced fertilizers according to tree age and soil-test recommendations.",

    irrigationInfo:
      "Provide irrigation during dry periods, particularly for young plants and fruit development.",

    pestInfo:
      "Mealybugs, scale insects and fruit flies may occur.",

    diseaseInfo:
      "Leaf spot, sooty mould and root diseases may occur.",

    preventionInfo:
      "Maintain orchard sanitation, control ants and sucking pests where required and monitor trees regularly.",

    expectedYield: {
      min: null,
      max: null,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest mature fruits when they attain suitable size and maturity. Avoid harvesting immature hard fruits.",

    isActive: true
  },

  // =====================================================
  // 14. Custard Apple
  // =====================================================
  {
    name: "Custard Apple",
    localNames: ["सीताफळ", "शरीफा"],
    description:
      "Custard apple is a hardy fruit crop suited to tropical and semi-arid regions.",
    generalInformation:
      "Custard apple is relatively drought tolerant once established and is commercially important in several dryland regions.",
    category: "fruit",

    image: {
      url: "",
      alt: "Custard apple tree with fruits",
      searchTerm: "custard apple sitaphal tree India"
    },

    suitableSoils: [
      "light black",
      "sandy loam",
      "well-drained loam"
    ],

    suitableSeasons: ["kharif"],

    suitableRegions: [
      "Maharashtra",
      "Madhya Pradesh",
      "Telangana",
      "Andhra Pradesh",
      "Rajasthan"
    ],

    temperature: {
      min: 20,
      max: 35
    },

    rainfall: {
      min: 50,
      max: 100
    },

    waterRequirement: "low",

    climate:
      "Warm tropical and semi-arid conditions are suitable.",

    sowingMonths: [6, 7, 8],

    durationDays: {
      min: 730,
      max: 1095
    },

    spacing: {
      row: 500,
      plant: 500,
      unit: "cm"
    },

    seedRate: {
      value: null,
      unit: "plants/acre"
    },

    sowingInfo:
      "Use healthy nursery plants and establish orchards during suitable moisture conditions.",

    fertilizerInfo:
      "Apply organic manure and balanced fertilizers according to soil testing and local recommendations.",

    irrigationInfo:
      "Custard apple is relatively drought tolerant, but irrigation during establishment and fruit development can improve performance.",

    pestInfo:
      "Fruit borer, mealybugs and scale insects may occur.",

    diseaseInfo:
      "Root rot and fruit diseases may occur under favorable conditions.",

    preventionInfo:
      "Maintain orchard sanitation, good drainage and regular pest monitoring.",

    expectedYield: {
      min: null,
      max: null,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest fruits when they show maturity characteristics but before excessive softening.",

    isActive: true
  },

  // =====================================================
  // 15. Aonla
  // =====================================================
  {
    name: "Aonla",
    localNames: ["आंवला", "आवळा", "Indian Gooseberry"],
    description:
      "Aonla is a hardy fruit tree adapted to tropical and subtropical conditions.",
    generalInformation:
      "Aonla is valued for its nutritious fruit and is used fresh as well as for processing. It is relatively hardy and suitable for dryland horticulture.",
    category: "fruit",

    image: {
      url: "",
      alt: "Aonla Indian gooseberry tree with fruits",
      searchTerm: "aonla amla Indian gooseberry tree India"
    },

    suitableSoils: [
      "loam",
      "sandy loam",
      "light alkaline soils"
    ],

    suitableSeasons: [
      "kharif",
      "rabi"
    ],

    suitableRegions: [
      "Uttar Pradesh",
      "Madhya Pradesh",
      "Rajasthan",
      "Maharashtra",
      "Bihar"
    ],

    temperature: {
      min: 20,
      max: 35
    },

    rainfall: {
      min: 50,
      max: 100
    },

    waterRequirement: "low",

    climate:
      "Tropical and subtropical conditions are suitable. Aonla is relatively tolerant of drought and soil variability.",

    sowingMonths: [6, 7, 8],

    durationDays: {
      min: 730,
      max: 1095
    },

    spacing: {
      row: 800,
      plant: 800,
      unit: "cm"
    },

    seedRate: {
      value: null,
      unit: "plants/acre"
    },

    sowingInfo:
      "Use healthy grafted or budded plants from reliable nurseries. Establish during suitable moisture conditions.",

    fertilizerInfo:
      "Apply organic manure and balanced nutrients according to tree age and soil testing.",

    irrigationInfo:
      "Young trees require irrigation during dry periods. Mature trees are comparatively drought tolerant.",

    pestInfo:
      "Bark-eating caterpillars, aphids and other pests may occur.",

    diseaseInfo:
      "Rust, fruit rot and fungal leaf diseases may occur.",

    preventionInfo:
      "Maintain orchard sanitation, remove affected plant parts and monitor pests and diseases.",

    expectedYield: {
      min: null,
      max: null,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest mature fruits when they attain characteristic size and colour.",

    isActive: true
  },

  // =====================================================
  // 16. Jackfruit
  // =====================================================
  {
    name: "Jackfruit",
    localNames: ["कटहल", "फणस", "Panasa"],
    description:
      "Jackfruit is a large tropical fruit tree producing edible fleshy fruits and seeds.",
    generalInformation:
      "Jackfruit is a perennial tropical tree cultivated for fresh fruit, processing and seeds. It requires adequate space and warm conditions.",
    category: "fruit",

    image: {
      url: "",
      alt: "Jackfruit tree with large fruits",
      searchTerm: "jackfruit tree fruit India"
    },

    suitableSoils: [
      "deep loam",
      "sandy loam",
      "well-drained lateritic"
    ],

    suitableSeasons: ["kharif"],

    suitableRegions: [
      "Kerala",
      "Karnataka",
      "Maharashtra",
      "West Bengal",
      "Assam"
    ],

    temperature: {
      min: 20,
      max: 35
    },

    rainfall: {
      min: 100,
      max: 200
    },

    waterRequirement: "medium",

    climate:
      "Warm humid tropical conditions are generally suitable.",

    sowingMonths: [6, 7, 8],

    durationDays: {
      min: 1095,
      max: 1825
    },

    spacing: {
      row: 1000,
      plant: 1000,
      unit: "cm"
    },

    seedRate: {
      value: null,
      unit: "plants/acre"
    },

    sowingInfo:
      "Use healthy nursery plants or suitable grafted material. Provide adequate space for tree canopy development.",

    fertilizerInfo:
      "Apply organic manure and balanced nutrients according to soil testing and tree age.",

    irrigationInfo:
      "Provide irrigation during prolonged dry periods, especially to young trees. Avoid prolonged waterlogging.",

    pestInfo:
      "Fruit borers, bark borers and sucking pests may occur.",

    diseaseInfo:
      "Fruit rot and fungal leaf diseases may occur.",

    preventionInfo:
      "Maintain orchard sanitation, good drainage and regular pest monitoring.",

    expectedYield: {
      min: null,
      max: null,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest when fruits reach the appropriate maturity stage according to intended use.",

    isActive: true
  },

  // =====================================================
  // 17. Litchi
  // =====================================================
  {
    name: "Litchi",
    localNames: ["लीची", "Litchi"],
    description:
      "Litchi is an important subtropical fruit crop requiring suitable winter and summer conditions.",
    generalInformation:
      "Litchi is a perennial fruit crop mainly grown in selected northern and eastern regions of India.",
    category: "fruit",

    image: {
      url: "",
      alt: "Litchi tree with fruit clusters",
      searchTerm: "litchi lychee fruit tree India"
    },

    suitableSoils: [
      "deep loam",
      "alluvial",
      "well-drained loam"
    ],

    suitableSeasons: ["kharif"],

    suitableRegions: [
      "Bihar",
      "West Bengal",
      "Jharkhand",
      "Uttar Pradesh",
      "Uttarakhand"
    ],

    temperature: {
      min: 15,
      max: 32
    },

    rainfall: {
      min: 100,
      max: 150
    },

    waterRequirement: "medium",

    climate:
      "Subtropical climate with suitable winter conditions and warm humid summers is generally favorable.",

    sowingMonths: [6, 7, 8],

    durationDays: {
      min: 1095,
      max: 1825
    },

    spacing: {
      row: 1000,
      plant: 1000,
      unit: "cm"
    },

    seedRate: {
      value: null,
      unit: "plants/acre"
    },

    sowingInfo:
      "Use healthy air-layered or nursery plants and establish orchards during suitable moisture conditions.",

    fertilizerInfo:
      "Apply nutrients based on soil testing, tree age and local horticultural recommendations.",

    irrigationInfo:
      "Maintain adequate soil moisture during critical development stages, particularly in dry periods.",

    pestInfo:
      "Fruit borers, mites and sucking pests may occur.",

    diseaseInfo:
      "Anthracnose and fungal fruit/leaf diseases may occur.",

    preventionInfo:
      "Maintain orchard sanitation, canopy management and regular monitoring.",

    expectedYield: {
      min: null,
      max: null,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest fruit clusters when the skin develops the appropriate colour and fruits reach market maturity.",

    isActive: true
  },

  // =====================================================
  // 18. Strawberry
  // =====================================================
  {
    name: "Strawberry",
    localNames: ["स्ट्रॉबेरी", "Strawberry"],
    description:
      "Strawberry is a high-value fruit crop grown mainly under cool conditions.",
    generalInformation:
      "Strawberry is a short-duration horticultural crop requiring cool temperatures and careful water management. It is often cultivated in specialized production systems.",
    category: "fruit",

    image: {
      url: "",
      alt: "Strawberry plants with ripe fruits",
      searchTerm: "strawberry farm India"
    },

    suitableSoils: [
      "sandy loam",
      "loam",
      "well-drained soil"
    ],

    suitableSeasons: ["rabi"],

    suitableRegions: [
      "Maharashtra",
      "Himachal Pradesh",
      "Uttarakhand",
      "Jammu and Kashmir"
    ],

    temperature: {
      min: 10,
      max: 25
    },

    rainfall: {
      min: 40,
      max: 60
    },

    waterRequirement: "medium",

    climate:
      "Cool climate is required for good fruit development and quality.",

    sowingMonths: [9, 10, 11],

    durationDays: {
      min: 120,
      max: 240
    },

    spacing: {
      row: 30,
      plant: 30,
      unit: "cm"
    },

    seedRate: {
      value: null,
      unit: "plants/acre"
    },

    sowingInfo:
      "Use healthy runners or certified planting material. Planting date should match the local production calendar.",

    fertilizerInfo:
      "Apply nutrients according to soil testing and crop stage. Avoid excessive nitrogen.",

    irrigationInfo:
      "Maintain uniform moisture using drip or other efficient irrigation systems where suitable.",

    pestInfo:
      "Aphids, mites, thrips and fruit-feeding pests may occur.",

    diseaseInfo:
      "Grey mould, powdery mildew and root diseases may occur.",

    preventionInfo:
      "Use healthy planting material, proper spacing, clean beds, drainage and regular monitoring.",

    expectedYield: {
      min: null,
      max: null,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest ripe or partially ripe fruits carefully according to market distance.",

    isActive: true
  },

  // =====================================================
  // 19. Dragon Fruit
  // =====================================================
  {
    name: "Dragon Fruit",
    localNames: ["ड्रॅगन फ्रूट", "कमलम"],
    description:
      "Dragon fruit is a high-value cactus fruit crop increasingly cultivated in India.",
    generalInformation:
      "Dragon fruit is a perennial climbing cactus requiring support structures and well-drained soil. It can tolerate relatively dry conditions after establishment.",
    category: "fruit",

    image: {
      url: "",
      alt: "Dragon fruit plant with fruits",
      searchTerm: "dragon fruit farm India"
    },

    suitableSoils: [
      "sandy loam",
      "loam",
      "well-drained soils"
    ],

    suitableSeasons: [
      "kharif",
      "rabi"
    ],

    suitableRegions: [
      "Maharashtra",
      "Gujarat",
      "Karnataka",
      "Andhra Pradesh",
      "Telangana"
    ],

    temperature: {
      min: 20,
      max: 35
    },

    rainfall: {
      min: 50,
      max: 100
    },

    waterRequirement: "low",

    climate:
      "Warm tropical and semi-arid conditions with good drainage are suitable.",

    sowingMonths: [6, 7, 8],

    durationDays: {
      min: 365,
      max: 730
    },

    spacing: {
      row: 300,
      plant: 200,
      unit: "cm"
    },

    seedRate: {
      value: null,
      unit: "plants/acre"
    },

    sowingInfo:
      "Commercial plantations are generally established using healthy stem cuttings and support structures.",

    fertilizerInfo:
      "Apply organic manure and balanced nutrients according to soil testing and local horticultural recommendations.",

    irrigationInfo:
      "Dragon fruit has relatively low water requirements but benefits from regular moisture during establishment and fruit development.",

    pestInfo:
      "Ants, mealybugs, scale insects and fruit-feeding pests may occur.",

    diseaseInfo:
      "Stem rot and fungal diseases may occur under excessive moisture.",

    preventionInfo:
      "Use healthy cuttings, good drainage, proper support, sanitation and controlled irrigation.",

    expectedYield: {
      min: null,
      max: null,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest fruits when they develop characteristic colour and maturity. Handle fruits carefully.",

    isActive: true
  },

  // =====================================================
  // 20. Ber
  // =====================================================
  {
    name: "Ber",
    localNames: ["बोर", "बेर", "Indian Jujube"],
    description:
      "Ber is a hardy fruit crop particularly suited to arid and semi-arid regions.",
    generalInformation:
      "Ber is relatively drought tolerant and can be cultivated in dryland horticulture systems. It is valued for fresh and processed fruit.",
    category: "fruit",

    image: {
      url: "",
      alt: "Ber Indian jujube tree with fruits",
      searchTerm: "ber Indian jujube fruit tree India"
    },

    suitableSoils: [
      "sandy loam",
      "loam",
      "light alkaline soils"
    ],

    suitableSeasons: [
      "kharif",
      "rabi"
    ],

    suitableRegions: [
      "Rajasthan",
      "Gujarat",
      "Maharashtra",
      "Haryana",
      "Punjab"
    ],

    temperature: {
      min: 20,
      max: 35
    },

    rainfall: {
      min: 25,
      max: 75
    },

    waterRequirement: "low",

    climate:
      "Hot and dry to semi-arid conditions are well suited to ber.",

    sowingMonths: [6, 7, 8],

    durationDays: {
      min: 730,
      max: 1095
    },

    spacing: {
      row: 700,
      plant: 700,
      unit: "cm"
    },

    seedRate: {
      value: null,
      unit: "plants/acre"
    },

    sowingInfo:
      "Use healthy budded or grafted plants of recommended varieties.",

    fertilizerInfo:
      "Apply organic manure and balanced nutrients based on soil testing and tree age.",

    irrigationInfo:
      "Ber is drought tolerant after establishment but benefits from irrigation during critical fruit development stages.",

    pestInfo:
      "Fruit fly, fruit borer and scale insects may occur.",

    diseaseInfo:
      "Powdery mildew and leaf/fruit diseases may occur.",

    preventionInfo:
      "Maintain orchard sanitation, prune appropriately and monitor pests and diseases.",

    expectedYield: {
      min: null,
      max: null,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest fruits when they reach the desired maturity and colour.",

    isActive: true
  },

  // =====================================================
  // 21. Phalsa
  // =====================================================
  {
    name: "Phalsa",
    localNames: ["फालसा", "Phalsa"],
    description:
      "Phalsa is a small fruit crop adapted to warm and dry conditions.",
    generalInformation:
      "Phalsa is a hardy fruit shrub producing small berries. It is cultivated mainly in selected parts of northern and central India.",
    category: "fruit",

    image: {
      url: "",
      alt: "Phalsa fruit shrub",
      searchTerm: "phalsa fruit plant India"
    },

    suitableSoils: [
      "sandy loam",
      "loam",
      "well-drained soils"
    ],

    suitableSeasons: ["kharif"],

    suitableRegions: [
      "Uttar Pradesh",
      "Punjab",
      "Haryana",
      "Rajasthan",
      "Maharashtra"
    ],

    temperature: {
      min: 20,
      max: 35
    },

    rainfall: {
      min: 40,
      max: 75
    },

    waterRequirement: "low",

    climate:
      "Warm and relatively dry climate is suitable.",

    sowingMonths: [6, 7, 8],

    durationDays: {
      min: 365,
      max: 730
    },

    spacing: {
      row: 200,
      plant: 200,
      unit: "cm"
    },

    seedRate: {
      value: null,
      unit: "plants/acre"
    },

    sowingInfo:
      "Use healthy nursery plants and establish them during suitable moisture conditions.",

    fertilizerInfo:
      "Apply organic manure and balanced nutrients according to soil testing and local recommendations.",

    irrigationInfo:
      "Provide irrigation during prolonged dry periods, particularly during establishment and fruit development.",

    pestInfo:
      "Fruit flies and sucking pests may occur.",

    diseaseInfo:
      "Leaf spots and fruit diseases may occur.",

    preventionInfo:
      "Maintain sanitation, remove diseased plant material and monitor pests regularly.",

    expectedYield: {
      min: null,
      max: null,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest berries when they develop their characteristic dark colour and maturity.",

    isActive: true
  },

  // =====================================================
  // 22. Jamun
  // =====================================================
  {
    name: "Jamun",
    localNames: ["जामुन", "जांभूळ", "Indian Blackberry"],
    description:
      "Jamun is a hardy perennial fruit tree suited to tropical and subtropical conditions.",
    generalInformation:
      "Jamun is a long-lived tree valued for its edible fruits. It is relatively tolerant of dry conditions after establishment.",
    category: "fruit",

    image: {
      url: "",
      alt: "Jamun tree with fruits",
      searchTerm: "jamun Indian blackberry tree India"
    },

    suitableSoils: [
      "loam",
      "alluvial",
      "well-drained soils"
    ],

    suitableSeasons: ["kharif"],

    suitableRegions: [
      "Maharashtra",
      "Uttar Pradesh",
      "Madhya Pradesh",
      "Bihar",
      "Gujarat"
    ],

    temperature: {
      min: 20,
      max: 35
    },

    rainfall: {
      min: 75,
      max: 150
    },

    waterRequirement: "low",

    climate:
      "Tropical and subtropical conditions are generally suitable.",

    sowingMonths: [6, 7, 8],

    durationDays: {
      min: 1095,
      max: 1825
    },

    spacing: {
      row: 1000,
      plant: 1000,
      unit: "cm"
    },

    seedRate: {
      value: null,
      unit: "plants/acre"
    },

    sowingInfo:
      "Use healthy nursery plants or recommended planting material. Provide sufficient space for tree growth.",

    fertilizerInfo:
      "Apply organic manure and balanced nutrients according to tree age and soil conditions.",

    irrigationInfo:
      "Young trees need irrigation during dry periods. Established trees are relatively drought tolerant.",

    pestInfo:
      "Fruit flies, scale insects and other fruit pests may occur.",

    diseaseInfo:
      "Leaf spots and fruit diseases may occur.",

    preventionInfo:
      "Maintain orchard sanitation, remove fallen fruits and monitor pests regularly.",

    expectedYield: {
      min: null,
      max: null,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest fully developed fruits when they attain characteristic dark purple colour.",

    isActive: true
  },

  // =====================================================
  // 23. Tamarind
  // =====================================================
  {
    name: "Tamarind",
    localNames: ["इमली", "चिंच", "Chinch"],
    description:
      "Tamarind is a long-lived perennial tree grown for its sour edible pulp.",
    generalInformation:
      "Tamarind is a hardy tree suited to tropical and semi-arid regions. It is cultivated for fruit pulp and other products.",
    category: "fruit",

    image: {
      url: "",
      alt: "Tamarind tree and pods",
      searchTerm: "tamarind tree pods India"
    },

    suitableSoils: [
      "loam",
      "sandy loam",
      "well-drained red soil"
    ],

    suitableSeasons: ["kharif"],

    suitableRegions: [
      "Maharashtra",
      "Karnataka",
      "Andhra Pradesh",
      "Tamil Nadu",
      "Telangana"
    ],

    temperature: {
      min: 20,
      max: 35
    },

    rainfall: {
      min: 50,
      max: 100
    },

    waterRequirement: "low",

    climate:
      "Warm tropical and semi-arid conditions are suitable.",

    sowingMonths: [6, 7, 8],

    durationDays: {
      min: 1825,
      max: 3650
    },

    spacing: {
      row: 1000,
      plant: 1000,
      unit: "cm"
    },

    seedRate: {
      value: null,
      unit: "plants/acre"
    },

    sowingInfo:
      "Use healthy nursery plants or recommended grafted material. Allow sufficient space for mature tree canopy.",

    fertilizerInfo:
      "Apply organic manure and balanced nutrients according to soil testing and tree age.",

    irrigationInfo:
      "Young plants require irrigation during establishment. Mature trees are relatively drought tolerant.",

    pestInfo:
      "Pod borers, scale insects and other pests may occur.",

    diseaseInfo:
      "Leaf spots and fungal diseases may occur.",

    preventionInfo:
      "Maintain orchard sanitation, proper pruning and regular pest monitoring.",

    expectedYield: {
      min: null,
      max: null,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest pods when they mature and develop the appropriate brown shell and pulp characteristics.",

    isActive: true
  },

  // =====================================================
  // 24. Avocado
  // =====================================================
  {
    name: "Avocado",
    localNames: ["एवोकाडो", "Avocado"],
    description:
      "Avocado is a high-value fruit crop cultivated in suitable tropical and subtropical regions.",
    generalInformation:
      "Avocado requires well-drained soil and is sensitive to prolonged waterlogging. Variety selection is important for local climate adaptation.",
    category: "fruit",

    image: {
      url: "",
      alt: "Avocado tree with fruits",
      searchTerm: "avocado fruit tree India"
    },

    suitableSoils: [
      "deep well-drained loam",
      "sandy loam",
      "well-drained lateritic soil"
    ],

    suitableSeasons: [
      "kharif",
      "rabi"
    ],

    suitableRegions: [
      "Karnataka",
      "Kerala",
      "Tamil Nadu",
      "Maharashtra",
      "Sikkim"
    ],

    temperature: {
      min: 15,
      max: 30
    },

    rainfall: {
      min: 75,
      max: 150
    },

    waterRequirement: "medium",

    climate:
      "Moderate tropical and subtropical conditions are suitable depending on variety.",

    sowingMonths: [6, 7, 8],

    durationDays: {
      min: 730,
      max: 1460
    },

    spacing: {
      row: 700,
      plant: 700,
      unit: "cm"
    },

    seedRate: {
      value: null,
      unit: "plants/acre"
    },

    sowingInfo:
      "Use locally adapted grafted plants from reliable nurseries. Good drainage is essential.",

    fertilizerInfo:
      "Use soil-test-based balanced nutrition and adjust according to tree age and local recommendations.",

    irrigationInfo:
      "Maintain adequate but not excessive moisture. Avoid waterlogging around roots.",

    pestInfo:
      "Scale insects, mites and other sucking pests may occur.",

    diseaseInfo:
      "Root rot and fungal diseases may occur in poorly drained soils.",

    preventionInfo:
      "Use healthy planting material, ensure excellent drainage and monitor the orchard regularly.",

    expectedYield: {
      min: null,
      max: null,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest according to variety-specific maturity indicators and market requirements.",

    isActive: true
  },

  // =====================================================
  // 25. Passion Fruit
  // =====================================================
  {
    name: "Passion Fruit",
    localNames: ["पॅशन फ्रूट", "Passion Fruit"],
    description:
      "Passion fruit is a climbing fruit crop cultivated in selected tropical and subtropical regions.",
    generalInformation:
      "Passion fruit is a perennial vine requiring support structures and suitable moisture. It is cultivated mainly in specialized horticultural areas.",
    category: "fruit",

    image: {
      url: "",
      alt: "Passion fruit vine with fruits",
      searchTerm: "passion fruit vine farm India"
    },

    suitableSoils: [
      "sandy loam",
      "loam",
      "well-drained soils"
    ],

    suitableSeasons: [
      "kharif",
      "rabi"
    ],

    suitableRegions: [
      "Karnataka",
      "Kerala",
      "Tamil Nadu",
      "Nagaland",
      "Mizoram"
    ],

    temperature: {
      min: 18,
      max: 30
    },

    rainfall: {
      min: 75,
      max: 150
    },

    waterRequirement: "medium",

    climate:
      "Warm and moderately humid conditions with good drainage are suitable.",

    sowingMonths: [6, 7, 8],

    durationDays: {
      min: 240,
      max: 365
    },

    spacing: {
      row: 300,
      plant: 300,
      unit: "cm"
    },

    seedRate: {
      value: null,
      unit: "plants/acre"
    },

    sowingInfo:
      "Use healthy seedlings or cuttings and provide a strong trellis or support system.",

    fertilizerInfo:
      "Apply organic manure and balanced nutrients according to soil testing and local horticultural recommendations.",

    irrigationInfo:
      "Maintain regular moisture during vine growth and fruit development while avoiding waterlogging.",

    pestInfo:
      "Fruit flies, mites, aphids and other sucking pests may occur.",

    diseaseInfo:
      "Fusarium wilt, fungal leaf diseases and fruit diseases may occur.",

    preventionInfo:
      "Use healthy planting material, good drainage, clean support systems and regular crop monitoring.",

    expectedYield: {
      min: null,
      max: null,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest fruits when they attain characteristic colour and maturity. Collect fallen ripe fruits promptly.",

    isActive: true
  },

  {
  name: "Pear",

  localNames: [
    "नाशपाती",
    "नाशपाती फल"
  ],

  description:
    "Pear is a temperate fruit crop grown mainly in cooler hill and temperate regions of India.",

  generalInformation:
    "Pear requires a suitable temperate climate and well-drained soil. Commercial production depends strongly on variety, chilling requirement, orchard management and local climate.",

  category: "fruit",

  suitableSoils: [
    "loamy",
    "sandy loam",
    "well-drained soil"
  ],

  suitableSeasons: [
    "temperate"
  ],

  suitableRegions: [
    "Jammu and Kashmir",
    "Himachal Pradesh",
    "Uttarakhand",
    "Punjab"
  ],

  temperature: {
    min: null,
    max: null
  },

  rainfall: {
    min: null,
    max: null
  },

  waterRequirement: "medium",

  climate:
    "Cool to temperate climate with suitable winter chilling.",

  sowingMonths: [],

  durationDays: {
    min: 900,
    max: 1200
  },

  spacing: {
    row: null,
    plant: null,
    unit: "m"
  },

  seedRate: {
    value: null,
    unit: "kg/acre"
  },

  sowingInfo:
    "Pear is generally established through grafted or budded nursery plants rather than direct seed sowing for commercial orchards.",

  fertilizerInfo:
    "Apply nutrients according to soil testing, tree age, variety and orchard management practices.",

  irrigationInfo:
    "Provide regular irrigation during establishment and critical fruit development periods while avoiding prolonged waterlogging.",

  pestInfo:
    "Common orchard pests may include aphids, pear psylla and fruit pests depending on the production region.",

  diseaseInfo:
    "Diseases such as fire blight and fungal diseases can occur depending on variety and local environmental conditions.",

  preventionInfo:
    "Use healthy planting material, maintain orchard sanitation, ensure proper canopy management and follow region-specific integrated pest and disease management.",

  expectedYield: {
    min: null,
    max: null,
    unit: "quintal/acre"
  },

  harvestInfo:
    "Harvest timing depends on variety, climate and maturity indicators. Fruits should be harvested carefully to avoid bruising.",

  image: {
    url: "",
    alt: "Pear fruits growing on a pear tree",
    searchTerm: "pear fruit tree India"
  },

  isActive: true
},

  // =====================================================
// 27. Peach
// =====================================================
{
  name: "Peach",

  localNames: [
    "आड़ू",
    "Peach"
  ],

  description:
    "Peach is a temperate fruit crop cultivated mainly in suitable hill and subtropical regions of India.",

  generalInformation:
    "Peach is a deciduous fruit tree requiring suitable winter chilling and a moderate growing climate. Commercial production depends on variety, region and orchard management.",

  category: "fruit",

  suitableSoils: [
    "well-drained loam",
    "sandy loam",
    "alluvial"
  ],

  suitableSeasons: [
    "temperate"
  ],

  suitableRegions: [
    "Jammu and Kashmir",
    "Himachal Pradesh",
    "Uttarakhand",
    "Punjab"
  ],

  temperature: {
    min: null,
    max: null
  },

  rainfall: {
    min: null,
    max: null
  },

  waterRequirement: "medium",

  climate:
    "Temperate to subtropical climate with suitable winter chilling and moderate growing conditions.",

  sowingMonths: [1, 2],

  durationDays: {
    min: 900,
    max: 1200
  },

  spacing: {
    row: 500,
    plant: 500,
    unit: "cm"
  },

  seedRate: {
    value: null,
    unit: "plants/acre"
  },

  sowingInfo:
    "Plant healthy nursery trees of locally recommended varieties during the appropriate dormant planting period.",

  fertilizerInfo:
    "Apply nutrients according to soil testing, tree age, variety and locally recommended orchard practices.",

  irrigationInfo:
    "Provide adequate moisture during active growth and fruit development while avoiding prolonged waterlogging.",

  pestInfo:
    "Fruit flies, aphids, scale insects and other orchard pests may affect peach.",

  diseaseInfo:
    "Leaf curl, brown rot and other fungal diseases may occur depending on region and weather.",

  preventionInfo:
    "Use healthy planting material, maintain orchard sanitation, prune appropriately and monitor pests and diseases regularly.",

  expectedYield: {
    min: null,
    max: null,
    unit: "quintal/acre"
  },

  harvestInfo:
    "Harvest fruits when they reach the appropriate maturity and firmness for the intended market.",

  image: {
    url: "",
    alt: "Peach fruits growing on a peach tree",
    searchTerm: "peach fruit tree India"
  },

  isActive: true
},

// =====================================================
// 28. Plum
// =====================================================
{
  name: "Plum",

  localNames: [
    "आलूबुखारा",
    "Plum"
  ],

  description:
    "Plum is a deciduous fruit crop grown mainly in temperate and suitable subtropical regions.",

  generalInformation:
    "Plum trees require suitable climatic conditions and, depending on cultivar, an appropriate winter chilling period. Orchard management is region and variety specific.",

  category: "fruit",

  suitableSoils: [
    "well-drained loam",
    "sandy loam",
    "alluvial"
  ],

  suitableSeasons: [
    "temperate"
  ],

  suitableRegions: [
    "Himachal Pradesh",
    "Jammu and Kashmir",
    "Uttarakhand",
    "Punjab"
  ],

  temperature: {
    min: null,
    max: null
  },

  rainfall: {
    min: null,
    max: null
  },

  waterRequirement: "medium",

  climate:
    "Temperate to subtropical conditions with suitable winter chilling are generally required.",

  sowingMonths: [1, 2],

  durationDays: {
    min: 900,
    max: 1200
  },

  spacing: {
    row: 500,
    plant: 500,
    unit: "cm"
  },

  seedRate: {
    value: null,
    unit: "plants/acre"
  },

  sowingInfo:
    "Plant healthy nursery trees of suitable locally recommended varieties during the dormant planting period.",

  fertilizerInfo:
    "Use soil-test-based nutrient management and adjust fertilizer according to tree age and orchard requirements.",

  irrigationInfo:
    "Maintain adequate soil moisture during growth and fruit development. Avoid excessive irrigation and waterlogging.",

  pestInfo:
    "Fruit flies, aphids, scale insects and other orchard pests may occur.",

  diseaseInfo:
    "Brown rot, bacterial diseases and other fungal diseases may occur depending on local conditions.",

  preventionInfo:
    "Use healthy planting material, orchard sanitation, appropriate pruning and regular pest and disease monitoring.",

  expectedYield: {
    min: null,
    max: null,
    unit: "quintal/acre"
  },

  harvestInfo:
    "Harvest fruits at the appropriate maturity stage according to variety and intended market.",

  image: {
    url: "",
    alt: "Plum fruits growing on a plum tree",
    searchTerm: "plum fruit tree India"
  },

  isActive: true
},

// =====================================================
// 29. Fig
// =====================================================
{
  name: "Fig",

  localNames: [
    "अंजीर",
    "Fig"
  ],

  description:
    "Fig is a fruit crop cultivated in warm and dry regions under suitable irrigation conditions.",

  generalInformation:
    "Fig is a perennial fruit crop adapted to warm conditions. It can be cultivated commercially in selected regions with suitable soil, climate and irrigation.",

  category: "fruit",

  suitableSoils: [
    "well-drained loam",
    "sandy loam",
    "black soil"
  ],

  suitableSeasons: [
    "kharif",
    "rabi"
  ],

  suitableRegions: [
    "Maharashtra",
    "Karnataka",
    "Tamil Nadu",
    "Gujarat"
  ],

  temperature: {
    min: null,
    max: null
  },

  rainfall: {
    min: null,
    max: null
  },

  waterRequirement: "medium",

  climate:
    "Warm and relatively dry conditions with adequate irrigation are generally suitable.",

  sowingMonths: [6, 7, 1, 2],

  durationDays: {
    min: 900,
    max: 1200
  },

  spacing: {
    row: 500,
    plant: 500,
    unit: "cm"
  },

  seedRate: {
    value: null,
    unit: "plants/acre"
  },

  sowingInfo:
    "Plant healthy nursery material during a locally suitable planting period and provide adequate drainage.",

  fertilizerInfo:
    "Apply nutrients according to soil testing, tree age and locally recommended fig orchard practices.",

  irrigationInfo:
    "Provide regular moisture during active growth and fruit development. Avoid prolonged waterlogging.",

  pestInfo:
    "Fruit flies, scale insects, mealybugs and other pests may affect fig orchards.",

  diseaseInfo:
    "Root diseases, rust and other fungal problems may occur under favorable conditions.",

  preventionInfo:
    "Use healthy planting material, maintain orchard sanitation, ensure good drainage and monitor pests and diseases.",

  expectedYield: {
    min: null,
    max: null,
    unit: "quintal/acre"
  },

  harvestInfo:
    "Harvest figs when fruits reach the desired maturity and softness for the intended market.",

  image: {
    url: "",
    alt: "Ripe figs growing on a fig tree",
    searchTerm: "fig fruit tree India"
  },

  isActive: true
},

// =====================================================
// 30. Apple
// =====================================================
{
  name: "Apple",

  localNames: [
    "सेब",
    "Apple"
  ],

  description:
    "Apple is an important temperate fruit crop requiring suitable winter chilling.",

  generalInformation:
    "Apple is a deciduous perennial fruit crop primarily cultivated in temperate hill regions. Variety selection and orchard management depend strongly on local climate.",

  category: "fruit",

  suitableSoils: [
    "well-drained loam",
    "sandy loam",
    "deep fertile soil"
  ],

  suitableSeasons: [
    "temperate"
  ],

  suitableRegions: [
    "Jammu and Kashmir",
    "Himachal Pradesh",
    "Uttarakhand",
    "Arunachal Pradesh"
  ],

  temperature: {
    min: null,
    max: null
  },

  rainfall: {
    min: null,
    max: null
  },

  waterRequirement: "medium",

  climate:
    "Cool temperate conditions with adequate winter chilling and a suitable growing season are required.",

  sowingMonths: [1, 2],

  durationDays: {
    min: 900,
    max: 1200
  },

  spacing: {
    row: 500,
    plant: 500,
    unit: "cm"
  },

  seedRate: {
    value: null,
    unit: "plants/acre"
  },

  sowingInfo:
    "Establish orchards using healthy, locally recommended nursery plants and suitable rootstocks during the appropriate planting period.",

  fertilizerInfo:
    "Use soil-test-based nutrient management and adjust fertilizers according to tree age, variety and orchard conditions.",

  irrigationInfo:
    "Provide adequate moisture during active growth and fruit development while maintaining good drainage.",

  pestInfo:
    "Codling moth, aphids, mites and other orchard pests may affect apple.",

  diseaseInfo:
    "Apple scab, powdery mildew and other diseases may occur depending on region and weather.",

  preventionInfo:
    "Use healthy planting material, maintain orchard sanitation, prune appropriately and follow locally recommended integrated pest and disease management.",

  expectedYield: {
    min: null,
    max: null,
    unit: "quintal/acre"
  },

  harvestInfo:
    "Harvest apples at the appropriate maturity stage based on variety, fruit development and intended storage or market.",

  image: {
    url: "",
    alt: "Apples growing on an apple tree",
    searchTerm: "apple fruit tree India"
  },

  isActive: true
},

  
];

module.exports = fruits;