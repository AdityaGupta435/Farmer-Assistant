const cashCrops = [
  // =====================================================
  // 1. Sugarcane
  // =====================================================
  {
    name: "Sugarcane",
    localNames: ["गन्ना", "ऊस"],
    description:
      "Sugarcane is one of India's major commercial crops and an important source of sugar and ethanol.",
    generalInformation:
      "Sugarcane is a long-duration tropical and subtropical crop requiring adequate moisture, nutrients and a long frost-free growing period.",
    category: "cash_crop",

    image: {
      url: "",
      alt: "Sugarcane field with mature sugarcane plants",
      searchTerm: "sugarcane field India"
    },

    suitableSoils: [
      "deep loam",
      "alluvial",
      "medium black soil",
      "well-drained clay loam"
    ],

    suitableSeasons: [
      "kharif",
      "rabi",
      "summer"
    ],

    suitableRegions: [
      "Maharashtra",
      "Uttar Pradesh",
      "Karnataka",
      "Tamil Nadu",
      "Gujarat"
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
      "Warm tropical and subtropical conditions with adequate moisture are suitable.",

    sowingMonths: [2, 3, 10, 11],

    durationDays: {
      min: 300,
      max: 450
    },

    spacing: {
      row: 120,
      plant: 30,
      unit: "cm"
    },

    seedRate: {
      value: null,
      unit: "setts/acre"
    },

    sowingInfo:
      "Plant healthy disease-free setts from recommended varieties. Planting season and method should follow regional recommendations.",

    fertilizerInfo:
      "Sugarcane has high nutrient demand. Apply soil-test-based balanced fertilizers and organic manure.",

    irrigationInfo:
      "Regular irrigation is important. Drip irrigation can improve water-use efficiency where suitable.",

    pestInfo:
      "Early shoot borer, top borer, internode borer, termites and white grubs may occur.",

    diseaseInfo:
      "Red rot, smut, wilt and ratoon decline may occur.",

    preventionInfo:
      "Use healthy planting material, crop rotation where practical, field sanitation and recommended pest and disease management.",

    expectedYield: {
      min: 250,
      max: 400,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest mature cane according to variety, crop age and local factory harvesting schedule.",

    isActive: true
  },

  // =====================================================
  // 2. Cotton
  // =====================================================
  {
    name: "Cotton",
    localNames: ["कपास", "कापूस"],
    description:
      "Cotton is a major fibre and commercial crop cultivated widely in India's rainfed and irrigated regions.",
    generalInformation:
      "Cotton requires a warm growing season and is cultivated mainly for lint and cottonseed.",
    category: "cash_crop",

    image: {
      url: "",
      alt: "Cotton plants with mature cotton bolls",
      searchTerm: "cotton field India"
    },

    suitableSoils: [
      "deep black soil",
      "medium black soil",
      "alluvial loam"
    ],

    suitableSeasons: ["kharif"],

    suitableRegions: [
      "Maharashtra",
      "Gujarat",
      "Telangana",
      "Andhra Pradesh",
      "Madhya Pradesh"
    ],

    temperature: {
      min: 21,
      max: 35
    },

    rainfall: {
      min: 50,
      max: 100
    },

    waterRequirement: "medium",

    climate:
      "Warm conditions with a relatively dry period during boll opening are generally favorable.",

    sowingMonths: [6, 7],

    durationDays: {
      min: 150,
      max: 210
    },

    spacing: {
      row: 90,
      plant: 45,
      unit: "cm"
    },

    seedRate: {
      value: null,
      unit: "kg/acre"
    },

    sowingInfo:
      "Use certified seed of locally recommended varieties or hybrids and sow according to regional rainfall and soil conditions.",

    fertilizerInfo:
      "Apply balanced nutrients based on soil testing and variety requirements. Avoid excessive nitrogen.",

    irrigationInfo:
      "Irrigation requirement varies with soil and rainfall. Provide moisture during critical flowering and boll development stages.",

    pestInfo:
      "American bollworm, pink bollworm, whitefly, jassids and thrips may occur.",

    diseaseInfo:
      "Bacterial blight, wilt and fungal diseases may occur.",

    preventionInfo:
      "Use recommended varieties, monitor pest populations, maintain field sanitation and follow integrated pest management.",

    expectedYield: {
      min: null,
      max: null,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Pick fully opened dry cotton bolls at regular intervals and keep harvested cotton clean and dry.",

    isActive: true
  },

  // =====================================================
  // 3. Jute
  // =====================================================
  {
    name: "Jute",
    localNames: ["जूट", "पाट"],
    description:
      "Jute is an important natural fibre crop mainly cultivated in warm humid regions.",
    generalInformation:
      "Jute is grown primarily for fibre obtained from the stem. Retting is an important post-harvest operation.",
    category: "cash_crop",

    image: {
      url: "",
      alt: "Jute crop field with tall green plants",
      searchTerm: "jute crop field India"
    },

    suitableSoils: [
      "alluvial",
      "sandy loam",
      "loam"
    ],

    suitableSeasons: ["kharif"],

    suitableRegions: [
      "West Bengal",
      "Bihar",
      "Assam",
      "Odisha"
    ],

    temperature: {
      min: 24,
      max: 35
    },

    rainfall: {
      min: 150,
      max: 250
    },

    waterRequirement: "high",

    climate:
      "Warm humid climate with adequate rainfall is suitable.",

    sowingMonths: [3, 4, 5],

    durationDays: {
      min: 120,
      max: 150
    },

    spacing: {
      row: 25,
      plant: 5,
      unit: "cm"
    },

    seedRate: {
      value: 5,
      unit: "kg/acre"
    },

    sowingInfo:
      "Sow good-quality seed in well-prepared soil during the recommended season.",

    fertilizerInfo:
      "Apply nutrients according to soil testing and locally recommended jute practices.",

    irrigationInfo:
      "Rainfall usually supplies much of the crop water requirement. Supplemental irrigation may be required during dry periods.",

    pestInfo:
      "Jute semilooper, hairy caterpillar and other defoliating insects may occur.",

    diseaseInfo:
      "Stem rot and other fungal diseases may occur.",

    preventionInfo:
      "Use healthy seed, maintain field sanitation, suitable plant population and crop rotation.",

    expectedYield: {
      min: 8,
      max: 15,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest plants at the recommended growth stage and follow proper retting practices for fibre extraction.",

    isActive: true
  },

  // =====================================================
  // 4. Tobacco
  // =====================================================
  {
    name: "Tobacco",
    localNames: ["तंबाखू", "तंबाखू"],
    description:
      "Tobacco is a commercial leaf crop cultivated in selected regions for processing.",
    generalInformation:
      "Tobacco production is highly variety- and region-specific. Leaf quality depends on soil, nutrition, irrigation and curing practices.",
    category: "cash_crop",

    image: {
      url: "",
      alt: "Tobacco plants growing in a field",
      searchTerm: "tobacco crop field India"
    },

    suitableSoils: [
      "sandy loam",
      "loam",
      "well-drained red soil"
    ],

    suitableSeasons: ["rabi"],

    suitableRegions: [
      "Andhra Pradesh",
      "Gujarat",
      "Karnataka",
      "Telangana"
    ],

    temperature: {
      min: 18,
      max: 30
    },

    rainfall: {
      min: 50,
      max: 100
    },

    waterRequirement: "medium",

    climate:
      "Moderate temperatures and suitable dry conditions during leaf maturity and curing are important.",

    sowingMonths: [9, 10, 11],

    durationDays: {
      min: 100,
      max: 150
    },

    spacing: {
      row: 90,
      plant: 60,
      unit: "cm"
    },

    seedRate: {
      value: null,
      unit: "kg/acre"
    },

    sowingInfo:
      "Raise healthy seedlings and transplant according to the locally recommended production system.",

    fertilizerInfo:
      "Nutrient requirements are strongly variety-specific. Follow soil-test-based and region-specific recommendations.",

    irrigationInfo:
      "Provide irrigation according to soil moisture and crop stage while avoiding excessive water.",

    pestInfo:
      "Tobacco caterpillar, aphids, whiteflies and other insect pests may occur.",

    diseaseInfo:
      "Leaf curl, damping-off, black shank and other diseases may occur.",

    preventionInfo:
      "Use healthy seedlings, field sanitation, crop rotation and recommended integrated pest management.",

    expectedYield: {
      min: null,
      max: null,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest leaves according to variety-specific maturity and curing requirements.",

    isActive: true
  },

  // =====================================================
  // 5. Tea
  // =====================================================
  {
    name: "Tea",
    localNames: ["चाय", "चहा"],
    description:
      "Tea is a perennial plantation crop grown for young leaves and shoots used to produce tea.",
    generalInformation:
      "Tea requires suitable humid climate, acidic well-drained soils and regular management of bushes and harvested shoots.",
    category: "cash_crop",

    image: {
      url: "",
      alt: "Tea plantation with rows of tea bushes",
      searchTerm: "tea plantation India"
    },

    suitableSoils: [
      "acidic loam",
      "well-drained lateritic soil",
      "forest loam"
    ],

    suitableSeasons: ["kharif"],

    suitableRegions: [
      "Assam",
      "West Bengal",
      "Tamil Nadu",
      "Kerala",
      "Karnataka"
    ],

    temperature: {
      min: 18,
      max: 30
    },

    rainfall: {
      min: 150,
      max: 300
    },

    waterRequirement: "high",

    climate:
      "Warm humid climate with well-distributed rainfall is generally favorable.",

    sowingMonths: [6, 7, 8],

    durationDays: {
      min: 1095,
      max: 1825
    },

    spacing: {
      row: 120,
      plant: 60,
      unit: "cm"
    },

    seedRate: {
      value: null,
      unit: "plants/acre"
    },

    sowingInfo:
      "Establish plantations using healthy nursery plants or approved planting material suited to the region.",

    fertilizerInfo:
      "Tea requires regular nutrient management. Soil and leaf testing can guide fertilizer application.",

    irrigationInfo:
      "Adequate soil moisture is important during dry periods. Mulching and irrigation may help where required.",

    pestInfo:
      "Tea mosquito bug, red spider mites, thrips and caterpillars may occur.",

    diseaseInfo:
      "Blister blight, root diseases and leaf diseases may occur.",

    preventionInfo:
      "Maintain proper shade, drainage, pruning, sanitation and regular pest and disease monitoring.",

    expectedYield: {
      min: null,
      max: null,
      unit: "kg/acre"
    },

    harvestInfo:
      "Harvest tender shoots according to the required plucking standard and processing system.",

    isActive: true
  },

  // =====================================================
  // 6. Coffee
  // =====================================================
  {
    name: "Coffee",
    localNames: ["कॉफी", "कॉफी"],
    description:
      "Coffee is an important plantation crop cultivated mainly in India's southern hill regions.",
    generalInformation:
      "Arabica and Robusta are the major commercial coffee types. Coffee generally benefits from suitable shade and well-drained soils.",
    category: "cash_crop",

    image: {
      url: "",
      alt: "Coffee plantation with coffee cherries",
      searchTerm: "coffee plantation India"
    },

    suitableSoils: [
      "deep loam",
      "well-drained forest soil",
      "lateritic loam"
    ],

    suitableSeasons: ["kharif"],

    suitableRegions: [
      "Karnataka",
      "Kerala",
      "Tamil Nadu"
    ],

    temperature: {
      min: 15,
      max: 30
    },

    rainfall: {
      min: 100,
      max: 250
    },

    waterRequirement: "medium",

    climate:
      "Moderate humid conditions with suitable shade and rainfall are favorable.",

    sowingMonths: [6, 7, 8],

    durationDays: {
      min: 730,
      max: 1095
    },

    spacing: {
      row: 240,
      plant: 180,
      unit: "cm"
    },

    seedRate: {
      value: null,
      unit: "plants/acre"
    },

    sowingInfo:
      "Use healthy nursery plants of suitable coffee type and establish them under appropriate shade conditions.",

    fertilizerInfo:
      "Apply nutrients based on soil testing, plant age and coffee-specific recommendations.",

    irrigationInfo:
      "Supplemental irrigation may be required during prolonged dry periods, especially during critical crop stages.",

    pestInfo:
      "Coffee berry borer, white stem borer and scale insects may occur.",

    diseaseInfo:
      "Coffee leaf rust, root diseases and berry diseases may occur.",

    preventionInfo:
      "Maintain shade and canopy management, sanitation, balanced nutrition and regular pest monitoring.",

    expectedYield: {
      min: null,
      max: null,
      unit: "kg/acre"
    },

    harvestInfo:
      "Harvest ripe coffee cherries and process them promptly using the appropriate method.",

    isActive: true
  },

  // =====================================================
  // 7. Rubber
  // =====================================================
  {
    name: "Rubber",
    localNames: ["रबर", "नैसर्गिक रबर"],
    description:
      "Natural rubber is a major plantation crop grown for latex production.",
    generalInformation:
      "Rubber is a long-lived perennial tree crop requiring warm humid conditions and regular plantation management.",
    category: "cash_crop",

    image: {
      url: "",
      alt: "Rubber plantation with rubber trees",
      searchTerm: "rubber plantation India"
    },

    suitableSoils: [
      "deep well-drained loam",
      "lateritic soil",
      "red loam"
    ],

    suitableSeasons: ["kharif"],

    suitableRegions: [
      "Kerala",
      "Karnataka",
      "Tamil Nadu",
      "Tripura"
    ],

    temperature: {
      min: 20,
      max: 35
    },

    rainfall: {
      min: 150,
      max: 300
    },

    waterRequirement: "high",

    climate:
      "Warm humid tropical conditions with high and well-distributed rainfall are suitable.",

    sowingMonths: [6, 7, 8],

    durationDays: {
      min: 1825,
      max: 3650
    },

    spacing: {
      row: 400,
      plant: 400,
      unit: "cm"
    },

    seedRate: {
      value: null,
      unit: "plants/acre"
    },

    sowingInfo:
      "Use healthy budded planting material from approved nurseries and establish plantations in suitable soil and climate.",

    fertilizerInfo:
      "Apply fertilizers according to soil testing, tree age and plantation recommendations.",

    irrigationInfo:
      "Young plantations may require moisture management during dry periods. Mature plantations generally depend largely on rainfall in suitable regions.",

    pestInfo:
      "Termites, scale insects and other plantation pests may occur.",

    diseaseInfo:
      "Abnormal leaf fall, pink disease and other fungal diseases may occur.",

    preventionInfo:
      "Use healthy planting material, maintain plantation sanitation and monitor trees regularly.",

    expectedYield: {
      min: null,
      max: null,
      unit: "kg/acre"
    },

    harvestInfo:
      "Latex tapping begins only after trees reach appropriate maturity. Follow recommended tapping systems.",

    isActive: true
  },

  // =====================================================
  // 8. Arecanut
  // =====================================================
  {
    name: "Arecanut",
    localNames: ["सुपारी", "सुपारीचे झाड"],
    description:
      "Arecanut is an important plantation crop cultivated for its dried nuts.",
    generalInformation:
      "Arecanut is a perennial palm crop requiring warm humid conditions, adequate moisture and good drainage.",
    category: "cash_crop",

    image: {
      url: "",
      alt: "Arecanut plantation with tall palms",
      searchTerm: "arecanut areca nut plantation India"
    },

    suitableSoils: [
      "deep loam",
      "lateritic loam",
      "well-drained alluvial soil"
    ],

    suitableSeasons: ["kharif"],

    suitableRegions: [
      "Karnataka",
      "Kerala",
      "Assam",
      "West Bengal",
      "Tamil Nadu"
    ],

    temperature: {
      min: 20,
      max: 35
    },

    rainfall: {
      min: 150,
      max: 300
    },

    waterRequirement: "high",

    climate:
      "Warm humid tropical conditions with adequate rainfall are suitable.",

    sowingMonths: [6, 7, 8],

    durationDays: {
      min: 1095,
      max: 1825
    },

    spacing: {
      row: 270,
      plant: 270,
      unit: "cm"
    },

    seedRate: {
      value: null,
      unit: "plants/acre"
    },

    sowingInfo:
      "Use healthy seedlings from recommended sources and establish palms in well-drained soil.",

    fertilizerInfo:
      "Apply organic manure and balanced fertilizers according to soil testing and palm age.",

    irrigationInfo:
      "Regular irrigation is important during dry periods. Avoid waterlogging.",

    pestInfo:
      "Spindle bug, mites, scale insects and other pests may occur.",

    diseaseInfo:
      "Mahali disease, yellow leaf disease and root diseases may occur.",

    preventionInfo:
      "Maintain drainage, sanitation, balanced nutrition and regular plantation monitoring.",

    expectedYield: {
      min: null,
      max: null,
      unit: "kg/acre"
    },

    harvestInfo:
      "Harvest mature nuts according to local practice and process them through proper drying and curing.",

    isActive: true
  },

  // =====================================================
  // 9. Cocoa
  // =====================================================
  {
    name: "Cocoa",
    localNames: ["कोको", "Cocoa"],
    description:
      "Cocoa is a high-value plantation crop grown mainly in humid tropical regions.",
    generalInformation:
      "Cocoa is commonly cultivated as an intercrop in coconut and arecanut plantations and requires partial shade during establishment.",
    category: "cash_crop",

    image: {
      url: "",
      alt: "Cocoa tree with cocoa pods",
      searchTerm: "cocoa plantation India"
    },

    suitableSoils: [
      "deep loam",
      "sandy loam",
      "well-drained lateritic soil"
    ],

    suitableSeasons: ["kharif"],

    suitableRegions: [
      "Kerala",
      "Karnataka",
      "Tamil Nadu",
      "Andhra Pradesh"
    ],

    temperature: {
      min: 20,
      max: 32
    },

    rainfall: {
      min: 150,
      max: 250
    },

    waterRequirement: "high",

    climate:
      "Warm humid tropical conditions with adequate rainfall and partial shade are suitable.",

    sowingMonths: [6, 7, 8],

    durationDays: {
      min: 730,
      max: 1095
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
      "Use healthy grafted or budded plants and provide suitable shade during establishment.",

    fertilizerInfo:
      "Apply organic manure and balanced nutrients according to soil testing and tree age.",

    irrigationInfo:
      "Maintain adequate moisture during dry periods. Mulching can help conserve soil moisture.",

    pestInfo:
      "Tea mosquito bug, mealybugs and pod borers may occur.",

    diseaseInfo:
      "Black pod disease, vascular streak dieback and fungal diseases may occur.",

    preventionInfo:
      "Maintain shade and canopy management, field sanitation, drainage and regular disease monitoring.",

    expectedYield: {
      min: null,
      max: null,
      unit: "kg/acre"
    },

    harvestInfo:
      "Harvest mature cocoa pods and process beans through fermentation and drying according to quality requirements.",

    isActive: true
  },

  // =====================================================
  // 10. Kenaf
  // =====================================================
  {
    name: "Kenaf",
    localNames: ["केनाफ", "Ambadi"],
    description:
      "Kenaf is a fibre crop cultivated for its strong bast fibre.",
    generalInformation:
      "Kenaf is a fast-growing annual fibre crop suited to warm conditions and adequate moisture.",
    category: "cash_crop",

    image: {
      url: "",
      alt: "Kenaf fibre crop in a field",
      searchTerm: "kenaf fibre crop India"
    },

    suitableSoils: [
      "loam",
      "sandy loam",
      "alluvial"
    ],

    suitableSeasons: ["kharif"],

    suitableRegions: [
      "West Bengal",
      "Bihar",
      "Odisha",
      "Assam",
      "Maharashtra"
    ],

    temperature: {
      min: 22,
      max: 35
    },

    rainfall: {
      min: 100,
      max: 200
    },

    waterRequirement: "medium",

    climate:
      "Warm humid conditions with adequate moisture are suitable.",

    sowingMonths: [5, 6, 7],

    durationDays: {
      min: 120,
      max: 160
    },

    spacing: {
      row: 30,
      plant: 10,
      unit: "cm"
    },

    seedRate: {
      value: 8,
      unit: "kg/acre"
    },

    sowingInfo:
      "Sow quality seed in well-prepared soil at the recommended plant population.",

    fertilizerInfo:
      "Apply balanced nutrients according to soil testing and local fibre-crop recommendations.",

    irrigationInfo:
      "Rainfall usually supports the crop in suitable regions. Supplemental irrigation may be useful during dry periods.",

    pestInfo:
      "Defoliating caterpillars and sucking pests may occur.",

    diseaseInfo:
      "Stem rot and leaf diseases may occur.",

    preventionInfo:
      "Use healthy seed, crop rotation, field sanitation and regular monitoring.",

    expectedYield: {
      min: 8,
      max: 15,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest at the recommended fibre maturity stage and process stems appropriately.",

    isActive: true
  },

  // =====================================================
  // 11. Mesta
  // =====================================================
  {
    name: "Mesta",
    localNames: ["मेस्ता", "Mesta"],
    description:
      "Mesta is a bast fibre crop cultivated in warm regions for fibre production.",
    generalInformation:
      "Mesta includes fibre-producing Hibiscus types and is grown mainly in rainfed conditions.",
    category: "cash_crop",

    image: {
      url: "",
      alt: "Mesta fibre crop field",
      searchTerm: "mesta fibre crop India"
    },

    suitableSoils: [
      "sandy loam",
      "loam",
      "alluvial"
    ],

    suitableSeasons: ["kharif"],

    suitableRegions: [
      "West Bengal",
      "Bihar",
      "Odisha",
      "Assam",
      "Maharashtra"
    ],

    temperature: {
      min: 22,
      max: 35
    },

    rainfall: {
      min: 100,
      max: 200
    },

    waterRequirement: "medium",

    climate:
      "Warm humid conditions with adequate rainfall are suitable.",

    sowingMonths: [5, 6, 7],

    durationDays: {
      min: 120,
      max: 180
    },

    spacing: {
      row: 30,
      plant: 10,
      unit: "cm"
    },

    seedRate: {
      value: 8,
      unit: "kg/acre"
    },

    sowingInfo:
      "Sow quality seed in well-prepared soil during the recommended kharif period.",

    fertilizerInfo:
      "Apply balanced fertilizers according to soil testing and local recommendations.",

    irrigationInfo:
      "The crop can be rainfed in suitable regions. Provide supplemental irrigation during prolonged dry periods.",

    pestInfo:
      "Defoliating caterpillars and other insect pests may occur.",

    diseaseInfo:
      "Stem and leaf fungal diseases may occur.",

    preventionInfo:
      "Use healthy seed, crop rotation, sanitation and regular pest monitoring.",

    expectedYield: {
      min: 7,
      max: 14,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest plants at suitable fibre maturity and process stems using recommended retting practices.",

    isActive: true
  },

  // =====================================================
  // 12. Betel Leaf
  // =====================================================
  {
    name: "Betel Leaf",
    localNames: ["पान", "नागवेली"],
    description:
      "Betel leaf is a commercial vine crop cultivated under specialized protected or semi-shaded conditions.",
    generalInformation:
      "Betel leaf requires warm humid conditions, support structures, regular moisture and careful disease management.",
    category: "cash_crop",

    image: {
      url: "",
      alt: "Betel leaf vine cultivation",
      searchTerm: "betel leaf cultivation India"
    },

    suitableSoils: [
      "loam",
      "sandy loam",
      "well-drained fertile soil"
    ],

    suitableSeasons: ["kharif"],

    suitableRegions: [
      "West Bengal",
      "Odisha",
      "Assam",
      "Bihar",
      "Maharashtra"
    ],

    temperature: {
      min: 20,
      max: 35
    },

    rainfall: {
      min: 100,
      max: 250
    },

    waterRequirement: "high",

    climate:
      "Warm humid conditions with partial shade and protection from strong winds are suitable.",

    sowingMonths: [6, 7, 8],

    durationDays: {
      min: 180,
      max: 365
    },

    spacing: {
      row: 100,
      plant: 100,
      unit: "cm"
    },

    seedRate: {
      value: null,
      unit: "cuttings/acre"
    },

    sowingInfo:
      "Establish healthy vine cuttings in prepared beds with suitable support and shade structures.",

    fertilizerInfo:
      "Apply organic manure and balanced nutrients according to soil conditions and local recommendations.",

    irrigationInfo:
      "Maintain regular moisture without waterlogging. Frequent light irrigation may be needed in dry weather.",

    pestInfo:
      "Aphids, scale insects, mites and leaf-feeding pests may occur.",

    diseaseInfo:
      "Leaf rot, foot rot and other fungal diseases may occur.",

    preventionInfo:
      "Use healthy planting material, maintain sanitation, ventilation, drainage and controlled irrigation.",

    expectedYield: {
      min: null,
      max: null,
      unit: "leaves/acre"
    },

    harvestInfo:
      "Harvest mature marketable leaves regularly and handle them carefully to preserve quality.",

    isActive: true
  },

  // =====================================================
  // 13. Vanilla
  // =====================================================
  {
    name: "Vanilla",
    localNames: ["वॅनिला", "Vanilla"],
    description:
      "Vanilla is a high-value perennial spice and commercial crop cultivated in humid tropical regions.",
    generalInformation:
      "Vanilla is a climbing orchid cultivated with support trees or structures. Commercial production requires careful pollination and curing.",
    category: "cash_crop",

    image: {
      url: "",
      alt: "Vanilla vine with vanilla pods",
      searchTerm: "vanilla plantation India"
    },

    suitableSoils: [
      "rich loam",
      "sandy loam",
      "well-drained organic soil"
    ],

    suitableSeasons: ["kharif"],

    suitableRegions: [
      "Kerala",
      "Karnataka",
      "Tamil Nadu"
    ],

    temperature: {
      min: 20,
      max: 30
    },

    rainfall: {
      min: 150,
      max: 250
    },

    waterRequirement: "high",

    climate:
      "Warm humid tropical conditions with partial shade and high atmospheric humidity are suitable.",

    sowingMonths: [6, 7, 8],

    durationDays: {
      min: 730,
      max: 1095
    },

    spacing: {
      row: 200,
      plant: 150,
      unit: "cm"
    },

    seedRate: {
      value: null,
      unit: "cuttings/acre"
    },

    sowingInfo:
      "Use healthy vine cuttings and establish them with suitable support and shade.",

    fertilizerInfo:
      "Apply organic matter and balanced nutrients according to soil testing and local recommendations.",

    irrigationInfo:
      "Maintain adequate moisture and humidity while ensuring good drainage.",

    pestInfo:
      "Snails, mealybugs and other pests may occur.",

    diseaseInfo:
      "Root and stem rots may occur under excessive moisture.",

    preventionInfo:
      "Use healthy planting material, good drainage, shade management, sanitation and regular monitoring.",

    expectedYield: {
      min: null,
      max: null,
      unit: "kg/acre"
    },

    harvestInfo:
      "Harvest mature green vanilla pods and cure them through the appropriate processing method.",

    isActive: true
  }
];

module.exports = cashCrops;