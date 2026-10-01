const otherCrops = [
  // =====================================================
  // 1. Coconut
  // =====================================================
  {
    name: "Coconut",
    localNames: ["नारियल", "नारळ"],
    description:
      "Coconut is an important perennial plantation crop cultivated in tropical coastal and inland regions.",
    generalInformation:
      "Coconut is a multipurpose palm providing coconut water, kernel, oil, fibre and other products. It performs best under warm humid conditions with good drainage.",
    category: "other",

    image: {
      url: "",
      alt: "Coconut palm plantation with mature coconuts",
      searchTerm: "coconut plantation India"
    },

    suitableSoils: [
      "sandy loam",
      "alluvial",
      "lateritic",
      "well-drained coastal soils"
    ],

    suitableSeasons: ["kharif", "rabi"],

    suitableRegions: [
      "Kerala",
      "Karnataka",
      "Tamil Nadu",
      "Andhra Pradesh",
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
      "Warm humid tropical conditions with adequate moisture are suitable.",

    sowingMonths: [6, 7, 8],

    durationDays: {
      min: 1095,
      max: 1825
    },

    spacing: {
      row: 750,
      plant: 750,
      unit: "cm"
    },

    seedRate: {
      value: null,
      unit: "plants/acre"
    },

    sowingInfo:
      "Establish plantations using healthy seedlings from recommended mother palms and reliable nurseries.",

    fertilizerInfo:
      "Apply organic manure and balanced fertilizers according to soil testing, palm age and local coconut recommendations.",

    irrigationInfo:
      "Regular irrigation during dry periods can improve productivity. Mulching can help conserve soil moisture.",

    pestInfo:
      "Rhinoceros beetle, red palm weevil, eriophyid mite and other pests may occur.",

    diseaseInfo:
      "Bud rot, root wilt and stem diseases may occur.",

    preventionInfo:
      "Maintain plantation sanitation, drainage, balanced nutrition and regular pest monitoring.",

    expectedYield: {
      min: null,
      max: null,
      unit: "nuts/acre"
    },

    harvestInfo:
      "Harvest mature coconuts according to intended use and local harvesting schedule.",

    isActive: true
  },

  // =====================================================
  // 2. Cashew
  // =====================================================
  {
    name: "Cashew",
    localNames: ["काजू", "काजू"],
    description:
      "Cashew is an important plantation crop suited to tropical and lateritic regions.",
    generalInformation:
      "Cashew is grown for its kernels and cashew nut shell liquid. It is relatively hardy and can perform under rainfed conditions in suitable regions.",
    category: "other",

    image: {
      url: "",
      alt: "Cashew tree with cashew apples and nuts",
      searchTerm: "cashew plantation India"
    },

    suitableSoils: [
      "sandy loam",
      "lateritic soil",
      "red soil",
      "well-drained soils"
    ],

    suitableSeasons: ["kharif"],

    suitableRegions: [
      "Maharashtra",
      "Goa",
      "Karnataka",
      "Kerala",
      "Odisha"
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
      "Warm tropical conditions with a distinct dry period are generally suitable.",

    sowingMonths: [6, 7, 8],

    durationDays: {
      min: 1095,
      max: 1825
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
      "Use healthy grafted plants of recommended varieties and establish orchards in well-drained soil.",

    fertilizerInfo:
      "Apply organic manure and balanced nutrients according to soil testing and tree age.",

    irrigationInfo:
      "Young plants need irrigation during dry periods. Mature trees can perform under rainfed conditions in suitable areas.",

    pestInfo:
      "Tea mosquito bug, stem and root borers and other pests may occur.",

    diseaseInfo:
      "Dieback, anthracnose and fungal diseases may occur.",

    preventionInfo:
      "Maintain orchard sanitation, pruning, balanced nutrition and regular pest monitoring.",

    expectedYield: {
      min: null,
      max: null,
      unit: "kg/acre"
    },

    harvestInfo:
      "Harvest fallen mature cashew nuts and separate them from cashew apples promptly.",

    isActive: true
  },

  // =====================================================
  // 3. Oil Palm
  // =====================================================
  {
    name: "Oil Palm",
    localNames: ["तेल पाम", "Oil Palm"],
    description:
      "Oil palm is a high-yielding perennial oilseed plantation crop requiring warm conditions and adequate water.",
    generalInformation:
      "Oil palm produces fresh fruit bunches used for palm oil extraction. Commercial cultivation requires suitable climate, water and organized management.",
    category: "other",

    image: {
      url: "",
      alt: "Oil palm plantation with fruit bunches",
      searchTerm: "oil palm plantation India"
    },

    suitableSoils: [
      "deep loam",
      "alluvial",
      "well-drained clay loam"
    ],

    suitableSeasons: ["kharif"],

    suitableRegions: [
      "Andhra Pradesh",
      "Telangana",
      "Kerala",
      "Karnataka",
      "Tamil Nadu"
    ],

    temperature: {
      min: 22,
      max: 35
    },

    rainfall: {
      min: 150,
      max: 250
    },

    waterRequirement: "very_high",

    climate:
      "Hot humid tropical conditions with high and well-distributed moisture are required.",

    sowingMonths: [6, 7, 8],

    durationDays: {
      min: 1095,
      max: 1825
    },

    spacing: {
      row: 900,
      plant: 900,
      unit: "cm"
    },

    seedRate: {
      value: null,
      unit: "plants/acre"
    },

    sowingInfo:
      "Use approved hybrid seedlings from reliable nurseries and establish plantations in officially suitable areas.",

    fertilizerInfo:
      "Oil palm has high nutrient demand. Apply fertilizers according to soil testing, leaf analysis and plantation recommendations.",

    irrigationInfo:
      "Adequate water is critical. Irrigation is generally required in regions where rainfall is insufficient.",

    pestInfo:
      "Rhinoceros beetle, leaf-eating caterpillars and other pests may occur.",

    diseaseInfo:
      "Basal stem rot and other fungal diseases may occur.",

    preventionInfo:
      "Use healthy planting material, maintain sanitation, balanced nutrition and regular plantation monitoring.",

    expectedYield: {
      min: null,
      max: null,
      unit: "tonne/acre"
    },

    harvestInfo:
      "Harvest fresh fruit bunches at appropriate maturity and deliver promptly for processing.",

    isActive: true
  },

  // =====================================================
  // 4. Bamboo
  // =====================================================
  {
    name: "Bamboo",
    localNames: ["बांस", "बांबू"],
    description:
      "Bamboo is a fast-growing multipurpose perennial crop used for construction, furniture, handicrafts and biomass.",
    generalInformation:
      "Bamboo can be cultivated commercially as a plantation crop and is useful for diversified farm income and agroforestry systems.",
    category: "other",

    image: {
      url: "",
      alt: "Bamboo plantation with tall bamboo culms",
      searchTerm: "bamboo plantation India"
    },

    suitableSoils: [
      "loam",
      "sandy loam",
      "alluvial",
      "well-drained soils"
    ],

    suitableSeasons: ["kharif"],

    suitableRegions: [
      "Maharashtra",
      "Madhya Pradesh",
      "Assam",
      "West Bengal",
      "Odisha"
    ],

    temperature: {
      min: 18,
      max: 35
    },

    rainfall: {
      min: 75,
      max: 200
    },

    waterRequirement: "medium",

    climate:
      "Warm tropical and subtropical conditions are suitable for many commercially cultivated bamboo species.",

    sowingMonths: [6, 7, 8],

    durationDays: {
      min: 365,
      max: 730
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
      "Plant healthy nursery-raised saplings or suitable vegetative planting material according to the selected bamboo species.",

    fertilizerInfo:
      "Apply organic manure and balanced nutrients according to soil conditions and plantation requirements.",

    irrigationInfo:
      "Provide irrigation during establishment and prolonged dry periods. Established plantations may depend on rainfall in suitable areas.",

    pestInfo:
      "Termites, bamboo borers and defoliating insects may occur.",

    diseaseInfo:
      "Fungal leaf and culm diseases may occur.",

    preventionInfo:
      "Use healthy planting material, maintain plantation sanitation and remove heavily affected culms.",

    expectedYield: {
      min: null,
      max: null,
      unit: "tonne/acre"
    },

    harvestInfo:
      "Harvest mature culms according to species and intended end use while maintaining healthy clump structure.",

    isActive: true
  },

  // =====================================================
  // 5. Moringa
  // =====================================================
  {
    name: "Moringa",
    localNames: ["सहजन", "शेवगा", "Drumstick"],
    description:
      "Moringa is a multipurpose tree crop cultivated for edible pods, leaves and other products.",
    generalInformation:
      "Moringa can be grown as an annual or perennial commercial crop depending on variety and production system.",
    category: "other",

    image: {
      url: "",
      alt: "Moringa tree with drumstick pods",
      searchTerm: "moringa drumstick crop India"
    },

    suitableSoils: [
      "sandy loam",
      "loam",
      "well-drained red soil",
      "light black soil"
    ],

    suitableSeasons: [
      "kharif",
      "rabi"
    ],

    suitableRegions: [
      "Tamil Nadu",
      "Andhra Pradesh",
      "Karnataka",
      "Maharashtra",
      "Gujarat"
    ],

    temperature: {
      min: 20,
      max: 35
    },

    rainfall: {
      min: 50,
      max: 150
    },

    waterRequirement: "low",

    climate:
      "Warm tropical and semi-arid conditions with good drainage are suitable.",

    sowingMonths: [6, 7, 8, 9],

    durationDays: {
      min: 180,
      max: 365
    },

    spacing: {
      row: 250,
      plant: 200,
      unit: "cm"
    },

    seedRate: {
      value: null,
      unit: "kg/acre"
    },

    sowingInfo:
      "Use quality seed or healthy planting material according to the selected production system and variety.",

    fertilizerInfo:
      "Apply organic manure and balanced nutrients based on soil testing and crop requirements.",

    irrigationInfo:
      "Moringa is relatively drought tolerant but irrigation during establishment and pod development can improve production.",

    pestInfo:
      "Pod fly, caterpillars, aphids and other pests may occur.",

    diseaseInfo:
      "Root rot and fungal leaf diseases may occur.",

    preventionInfo:
      "Maintain good drainage, field sanitation, suitable spacing and regular pest monitoring.",

    expectedYield: {
      min: null,
      max: null,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest tender pods at the appropriate edible stage. Leaves can also be harvested according to the production system.",

    isActive: true
  },

  // =====================================================
  // 6. Stevia
  // =====================================================
  {
    name: "Stevia",
    localNames: ["स्टेव्हिया", "Stevia"],
    description:
      "Stevia is a high-value herb cultivated for its naturally sweet leaves.",
    generalInformation:
      "Stevia is a perennial herb that can be cultivated commercially in suitable warm regions. Production depends on variety, planting material and local market demand.",
    category: "other",

    image: {
      url: "",
      alt: "Stevia plants with green leaves",
      searchTerm: "stevia crop plantation India"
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
      "Maharashtra",
      "Tamil Nadu",
      "Andhra Pradesh"
    ],

    temperature: {
      min: 20,
      max: 30
    },

    rainfall: {
      min: 75,
      max: 125
    },

    waterRequirement: "medium",

    climate:
      "Warm conditions with adequate moisture and good drainage are generally suitable.",

    sowingMonths: [6, 7, 8, 9],

    durationDays: {
      min: 90,
      max: 180
    },

    spacing: {
      row: 45,
      plant: 30,
      unit: "cm"
    },

    seedRate: {
      value: null,
      unit: "plants/acre"
    },

    sowingInfo:
      "Commercial cultivation generally uses healthy vegetative planting material. Use locally recommended planting methods.",

    fertilizerInfo:
      "Apply organic manure and balanced nutrients according to soil testing and crop growth.",

    irrigationInfo:
      "Maintain uniform moisture during establishment and leaf production while avoiding waterlogging.",

    pestInfo:
      "Aphids, mites and other sucking pests may occur.",

    diseaseInfo:
      "Root rot and leaf diseases may occur under excessive moisture.",

    preventionInfo:
      "Use healthy planting material, good drainage, proper spacing and regular monitoring.",

    expectedYield: {
      min: null,
      max: null,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest leaves before or around flowering according to local production practices and processing requirements.",

    isActive: true
  },

  // =====================================================
  // 7. Lemongrass
  // =====================================================
  {
    name: "Lemongrass",
    localNames: ["लेमनग्रास", "गवती चहा"],
    description:
      "Lemongrass is an aromatic grass cultivated commercially for essential oil.",
    generalInformation:
      "Lemongrass is a hardy aromatic crop suitable for warm regions and can be integrated into diversified farming systems.",
    category: "other",

    image: {
      url: "",
      alt: "Lemongrass plantation with aromatic grass",
      searchTerm: "lemongrass crop field India"
    },

    suitableSoils: [
      "sandy loam",
      "loam",
      "well-drained red soil"
    ],

    suitableSeasons: [
      "kharif",
      "rabi"
    ],

    suitableRegions: [
      "Kerala",
      "Karnataka",
      "Maharashtra",
      "Uttar Pradesh",
      "Assam"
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
      "Warm tropical and subtropical conditions are suitable.",

    sowingMonths: [6, 7, 8],

    durationDays: {
      min: 120,
      max: 180
    },

    spacing: {
      row: 60,
      plant: 45,
      unit: "cm"
    },

    seedRate: {
      value: null,
      unit: "slips/acre"
    },

    sowingInfo:
      "Plant healthy slips or vegetative material from suitable varieties in well-prepared soil.",

    fertilizerInfo:
      "Apply organic manure and balanced nutrients based on soil testing and local recommendations.",

    irrigationInfo:
      "Provide irrigation during establishment and dry periods. Avoid prolonged waterlogging.",

    pestInfo:
      "Grasshoppers and other foliage-feeding pests may occur.",

    diseaseInfo:
      "Leaf blight and other fungal diseases may occur.",

    preventionInfo:
      "Use healthy planting material, maintain field sanitation and avoid excessive moisture.",

    expectedYield: {
      min: null,
      max: null,
      unit: "kg/acre"
    },

    harvestInfo:
      "Harvest mature leaves and stems at suitable intervals for essential oil extraction.",

    isActive: true
  },

  // =====================================================
  // 8. Ashwagandha
  // =====================================================
  {
    name: "Ashwagandha",
    localNames: ["अश्वगंधा", "अश्वगंध"],
    description:
      "Ashwagandha is an important medicinal crop cultivated mainly for its roots.",
    generalInformation:
      "Ashwagandha is a relatively hardy medicinal crop suited to dry and semi-arid conditions with well-drained soils.",
    category: "other",

    image: {
      url: "",
      alt: "Ashwagandha medicinal crop plants",
      searchTerm: "ashwagandha crop field India"
    },

    suitableSoils: [
      "sandy loam",
      "light red soil",
      "well-drained loam"
    ],

    suitableSeasons: ["kharif"],

    suitableRegions: [
      "Madhya Pradesh",
      "Rajasthan",
      "Maharashtra",
      "Gujarat",
      "Karnataka"
    ],

    temperature: {
      min: 20,
      max: 35
    },

    rainfall: {
      min: 50,
      max: 75
    },

    waterRequirement: "low",

    climate:
      "Warm dry and semi-arid conditions with limited but well-timed moisture are suitable.",

    sowingMonths: [7, 8, 9],

    durationDays: {
      min: 150,
      max: 180
    },

    spacing: {
      row: 30,
      plant: 10,
      unit: "cm"
    },

    seedRate: {
      value: 2,
      unit: "kg/acre"
    },

    sowingInfo:
      "Sow quality seed in well-prepared soil at the beginning of the suitable rainy period.",

    fertilizerInfo:
      "Apply organic manure and nutrients according to soil testing and local medicinal-crop recommendations.",

    irrigationInfo:
      "Ashwagandha generally requires limited irrigation. Excess moisture can harm root development.",

    pestInfo:
      "Aphids, mites and foliage-feeding insects may occur.",

    diseaseInfo:
      "Seedling diseases, root rot and leaf diseases may occur.",

    preventionInfo:
      "Use healthy seed, proper drainage, suitable plant population and field sanitation.",

    expectedYield: {
      min: 3,
      max: 6,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest mature plants when foliage dries and roots reach suitable maturity for processing.",

    isActive: true
  },

  // =====================================================
  // 9. Isabgol
  // =====================================================
  {
    name: "Isabgol",
    localNames: ["इसबगोल", "Psyllium"],
    description:
      "Isabgol is an important medicinal seed crop cultivated mainly under cool and dry conditions.",
    generalInformation:
      "Isabgol is cultivated for its seeds and husk, which are important commercial products.",
    category: "other",

    image: {
      url: "",
      alt: "Isabgol psyllium crop field",
      searchTerm: "isabgol psyllium crop India"
    },

    suitableSoils: [
      "sandy loam",
      "loam",
      "well-drained soils"
    ],

    suitableSeasons: ["rabi"],

    suitableRegions: [
      "Gujarat",
      "Rajasthan",
      "Madhya Pradesh"
    ],

    temperature: {
      min: 15,
      max: 30
    },

    rainfall: {
      min: 30,
      max: 60
    },

    waterRequirement: "low",

    climate:
      "Cool and dry conditions are preferred. Excess rainfall during maturity can damage seed quality.",

    sowingMonths: [10, 11],

    durationDays: {
      min: 100,
      max: 130
    },

    spacing: {
      row: 30,
      plant: 10,
      unit: "cm"
    },

    seedRate: {
      value: 2,
      unit: "kg/acre"
    },

    sowingInfo:
      "Sow quality seed in fine, well-prepared soil during the recommended rabi period.",

    fertilizerInfo:
      "Apply balanced nutrition according to soil testing and local recommendations.",

    irrigationInfo:
      "Provide light irrigation according to soil moisture and avoid excess irrigation.",

    pestInfo:
      "Aphids and other sucking pests may occur.",

    diseaseInfo:
      "Downy mildew and other fungal diseases may occur.",

    preventionInfo:
      "Use healthy seed, proper spacing, crop rotation and field sanitation.",

    expectedYield: {
      min: 2,
      max: 4,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest when plants mature and seed spikes dry sufficiently. Handle carefully to preserve husk quality.",

    isActive: true
  },

  // =====================================================
  // 10. Senna
  // =====================================================
  {
    name: "Senna",
    localNames: ["सनाय", "Senna"],
    description:
      "Senna is a medicinal crop cultivated commercially for its leaves and pods.",
    generalInformation:
      "Senna is a drought-tolerant medicinal plant suited to warm and relatively dry regions.",
    category: "other",

    image: {
      url: "",
      alt: "Senna medicinal crop plants",
      searchTerm: "senna medicinal plant crop India"
    },

    suitableSoils: [
      "sandy loam",
      "red soil",
      "well-drained loam"
    ],

    suitableSeasons: ["kharif"],

    suitableRegions: [
      "Tamil Nadu",
      "Rajasthan",
      "Gujarat",
      "Maharashtra"
    ],

    temperature: {
      min: 20,
      max: 35
    },

    rainfall: {
      min: 40,
      max: 100
    },

    waterRequirement: "low",

    climate:
      "Warm dry and semi-arid conditions with good drainage are suitable.",

    sowingMonths: [6, 7, 8],

    durationDays: {
      min: 150,
      max: 240
    },

    spacing: {
      row: 45,
      plant: 30,
      unit: "cm"
    },

    seedRate: {
      value: 4,
      unit: "kg/acre"
    },

    sowingInfo:
      "Sow quality seed in well-prepared soil during the recommended season.",

    fertilizerInfo:
      "Apply organic manure and balanced nutrients according to soil testing and crop requirement.",

    irrigationInfo:
      "Senna is relatively drought tolerant. Irrigation may be provided during establishment and prolonged dry periods.",

    pestInfo:
      "Leaf-feeding caterpillars and sucking pests may occur.",

    diseaseInfo:
      "Leaf spots and fungal diseases may occur.",

    preventionInfo:
      "Use healthy seed, field sanitation, suitable spacing and regular monitoring.",

    expectedYield: {
      min: null,
      max: null,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest leaves and pods at the appropriate maturity stage according to the intended medicinal product.",

    isActive: true
  }
];

module.exports = otherCrops;