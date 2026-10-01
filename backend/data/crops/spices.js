const spices = [
  // =====================================================
  // 1. Turmeric
  // =====================================================
  {
    name: "Turmeric",
    localNames: ["हल्दी", "हळद"],
    description:
      "Turmeric is an important rhizomatous spice crop widely cultivated in India.",
    generalInformation:
      "Turmeric is mainly grown for its underground rhizomes, which are used as a spice, colouring agent and for processing.",
    category: "spice",

    image: {
      url: "",
      alt: "Turmeric plants and fresh turmeric rhizomes",
      searchTerm: "turmeric crop field India"
    },

    suitableSoils: [
      "well-drained loam",
      "sandy loam",
      "clay loam"
    ],

    suitableSeasons: ["kharif"],

    suitableRegions: [
      "Maharashtra",
      "Telangana",
      "Andhra Pradesh",
      "Karnataka",
      "Tamil Nadu"
    ],

    temperature: {
      min: 20,
      max: 35
    },

    rainfall: {
      min: 100,
      max: 200
    },

    waterRequirement: "high",

    climate:
      "Warm and humid tropical conditions with adequate moisture are suitable.",

    sowingMonths: [5, 6, 7],

    durationDays: {
      min: 180,
      max: 270
    },

    spacing: {
      row: 30,
      plant: 20,
      unit: "cm"
    },

    seedRate: {
      value: 800,
      unit: "kg/acre"
    },

    sowingInfo:
      "Plant healthy disease-free rhizomes in well-prepared soil at the beginning of the suitable rainy season.",

    fertilizerInfo:
      "Apply organic manure and balanced nutrients according to soil testing and local turmeric recommendations.",

    irrigationInfo:
      "Maintain adequate soil moisture during crop growth while preventing prolonged waterlogging.",

    pestInfo:
      "Shoot borer, rhizome scale and leaf-feeding pests may occur.",

    diseaseInfo:
      "Rhizome rot, leaf blotch and leaf spot may occur.",

    preventionInfo:
      "Use healthy seed rhizomes, proper drainage, crop rotation and field sanitation.",

    expectedYield: {
      min: 20,
      max: 40,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest when leaves and pseudostems begin to dry and the rhizomes reach maturity.",

    isActive: true
  },

  // =====================================================
  // 2. Ginger
  // =====================================================
  {
    name: "Ginger",
    localNames: ["अदरक", "आले"],
    description:
      "Ginger is an important tropical spice crop cultivated for its aromatic rhizomes.",
    generalInformation:
      "Ginger requires warm humid conditions and well-drained soil. The rhizomes are used fresh, dried and processed.",
    category: "spice",

    image: {
      url: "",
      alt: "Ginger plants and ginger rhizomes",
      searchTerm: "ginger crop field India"
    },

    suitableSoils: [
      "sandy loam",
      "loam",
      "well-drained clay loam"
    ],

    suitableSeasons: ["kharif"],

    suitableRegions: [
      "Kerala",
      "Karnataka",
      "Maharashtra",
      "Odisha",
      "Meghalaya"
    ],

    temperature: {
      min: 20,
      max: 30
    },

    rainfall: {
      min: 100,
      max: 200
    },

    waterRequirement: "high",

    climate:
      "Warm humid conditions with well-distributed moisture are generally favorable.",

    sowingMonths: [5, 6, 7],

    durationDays: {
      min: 180,
      max: 240
    },

    spacing: {
      row: 30,
      plant: 20,
      unit: "cm"
    },

    seedRate: {
      value: 800,
      unit: "kg/acre"
    },

    sowingInfo:
      "Use healthy disease-free seed rhizomes and plant them in raised beds or well-drained fields.",

    fertilizerInfo:
      "Apply organic manure and balanced fertilizers based on soil testing and local recommendations.",

    irrigationInfo:
      "Maintain uniform moisture during crop growth. Avoid standing water.",

    pestInfo:
      "Shoot borer, rhizome scale and sucking pests may occur.",

    diseaseInfo:
      "Soft rot, bacterial wilt and leaf spot may occur.",

    preventionInfo:
      "Use healthy planting material, good drainage, crop rotation and proper field sanitation.",

    expectedYield: {
      min: 30,
      max: 60,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest when leaves turn yellow and begin to dry. Young ginger may be harvested earlier for fresh use.",

    isActive: true
  },

  // =====================================================
  // 3. Chilli
  // =====================================================
  {
    name: "Chilli",
    localNames: ["मिर्च", "मिरची"],
    description:
      "Chilli is an important spice and vegetable crop cultivated throughout India.",
    generalInformation:
      "Chilli is grown for fresh green fruits as well as dried red chilli. Variety selection depends on market and climate.",
    category: "spice",

    image: {
      url: "",
      alt: "Green chilli plants with chilli fruits",
      searchTerm: "green chilli crop India"
    },

    suitableSoils: [
      "sandy loam",
      "loam",
      "well-drained black soil"
    ],

    suitableSeasons: [
      "kharif",
      "rabi",
      "summer"
    ],

    suitableRegions: [
      "Andhra Pradesh",
      "Telangana",
      "Karnataka",
      "Maharashtra",
      "Madhya Pradesh"
    ],

    temperature: {
      min: 18,
      max: 32
    },

    rainfall: {
      min: 60,
      max: 125
    },

    waterRequirement: "medium",

    climate:
      "Warm conditions are suitable. Excessive rainfall and waterlogging can increase disease problems.",

    sowingMonths: [6, 7, 8, 9],

    durationDays: {
      min: 150,
      max: 240
    },

    spacing: {
      row: 60,
      plant: 45,
      unit: "cm"
    },

    seedRate: {
      value: 0.5,
      unit: "kg/acre"
    },

    sowingInfo:
      "Raise healthy seedlings and transplant them at the recommended age and spacing.",

    fertilizerInfo:
      "Apply nutrients according to soil testing and crop stage. Avoid excessive nitrogen.",

    irrigationInfo:
      "Provide irrigation according to soil moisture and crop stage. Avoid waterlogging.",

    pestInfo:
      "Thrips, mites, aphids and fruit borers may occur.",

    diseaseInfo:
      "Damping-off, leaf curl virus, anthracnose and wilt may occur.",

    preventionInfo:
      "Use healthy seedlings, manage insect vectors, maintain field sanitation and monitor regularly.",

    expectedYield: {
      min: 15,
      max: 40,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest green fruits at suitable market maturity or allow fruits to mature fully for dry chilli production.",

    isActive: true
  },

  // =====================================================
  // 4. Coriander Seed
  // =====================================================
  {
    name: "Coriander",
    localNames: ["धनिया", "कोथिंबीर"],
    description:
      "Coriander is cultivated for both its aromatic seeds and fresh leaves.",
    generalInformation:
      "Coriander is an important spice crop that can be grown as a seed crop or leafy vegetable depending on variety and production objective.",
    category: "spice",

    image: {
      url: "",
      alt: "Coriander crop with green foliage",
      searchTerm: "coriander crop field India"
    },

    suitableSoils: [
      "loam",
      "sandy loam",
      "well-drained black soil"
    ],

    suitableSeasons: [
      "rabi",
      "kharif"
    ],

    suitableRegions: [
      "Rajasthan",
      "Madhya Pradesh",
      "Gujarat",
      "Maharashtra",
      "Andhra Pradesh"
    ],

    temperature: {
      min: 15,
      max: 30
    },

    rainfall: {
      min: 40,
      max: 75
    },

    waterRequirement: "low",

    climate:
      "Moderately cool and dry conditions are generally suitable for seed production.",

    sowingMonths: [10, 11, 12],

    durationDays: {
      min: 90,
      max: 130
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
      "Use good-quality seed and sow in well-prepared soil. Seed treatment may be followed according to local recommendations.",

    fertilizerInfo:
      "Apply organic manure and balanced fertilizers based on soil testing.",

    irrigationInfo:
      "Provide light irrigation at suitable crop stages. Avoid excessive moisture.",

    pestInfo:
      "Aphids, powdery mildew-associated pests and sucking insects may occur.",

    diseaseInfo:
      "Powdery mildew, wilt and stem gall may occur.",

    preventionInfo:
      "Use healthy seed, crop rotation, proper spacing and field sanitation.",

    expectedYield: {
      min: 3,
      max: 7,
      unit: "quintal/acre"
    },

    harvestInfo:
      "For seed production, harvest when seeds mature and plants begin drying.",

    isActive: true
  },

  // =====================================================
  // 5. Cumin
  // =====================================================
  {
    name: "Cumin",
    localNames: ["जीरा", "Cumin"],
    description:
      "Cumin is an important seed spice crop mainly cultivated under cool and dry conditions.",
    generalInformation:
      "Cumin is particularly important in western India. Dry weather during crop development and maturity is desirable.",
    category: "spice",

    image: {
      url: "",
      alt: "Cumin crop with cumin seeds",
      searchTerm: "cumin crop India"
    },

    suitableSoils: [
      "sandy loam",
      "loam",
      "well-drained soils"
    ],

    suitableSeasons: ["rabi"],

    suitableRegions: [
      "Gujarat",
      "Rajasthan"
    ],

    temperature: {
      min: 15,
      max: 25
    },

    rainfall: {
      min: 20,
      max: 50
    },

    waterRequirement: "low",

    climate:
      "Cool dry weather is preferred. Excess humidity during flowering and seed development can increase disease risk.",

    sowingMonths: [10, 11],

    durationDays: {
      min: 90,
      max: 120
    },

    spacing: {
      row: 25,
      plant: 10,
      unit: "cm"
    },

    seedRate: {
      value: 4,
      unit: "kg/acre"
    },

    sowingInfo:
      "Sow quality seed in well-prepared and well-drained soil during the recommended rabi window.",

    fertilizerInfo:
      "Use soil-test-based nutrition and avoid excessive nitrogen.",

    irrigationInfo:
      "Provide light irrigation according to soil moisture. Avoid excess irrigation.",

    pestInfo:
      "Aphids and other sucking pests may occur.",

    diseaseInfo:
      "Wilt and powdery mildew are important diseases.",

    preventionInfo:
      "Use healthy seed, crop rotation, good drainage and regular disease monitoring.",

    expectedYield: {
      min: 2,
      max: 5,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest when seeds mature and plants begin drying. Dry harvested plants properly before threshing.",

    isActive: true
  },

  // =====================================================
  // 6. Fennel
  // =====================================================
  {
    name: "Fennel",
    localNames: ["सौंफ", "बडीशेप"],
    description:
      "Fennel is an important seed spice crop cultivated mainly during the cool season.",
    generalInformation:
      "Fennel is grown for aromatic seeds used as a spice and flavouring ingredient.",
    category: "spice",

    image: {
      url: "",
      alt: "Fennel plants with seed umbels",
      searchTerm: "fennel crop field India"
    },

    suitableSoils: [
      "loam",
      "sandy loam",
      "well-drained alluvial"
    ],

    suitableSeasons: ["rabi"],

    suitableRegions: [
      "Gujarat",
      "Rajasthan",
      "Madhya Pradesh",
      "Punjab"
    ],

    temperature: {
      min: 15,
      max: 30
    },

    rainfall: {
      min: 30,
      max: 60
    },

    waterRequirement: "medium",

    climate:
      "Cool and moderately dry conditions are generally favorable.",

    sowingMonths: [10, 11],

    durationDays: {
      min: 150,
      max: 210
    },

    spacing: {
      row: 45,
      plant: 20,
      unit: "cm"
    },

    seedRate: {
      value: 4,
      unit: "kg/acre"
    },

    sowingInfo:
      "Sow quality seed in well-prepared soil during the recommended rabi period.",

    fertilizerInfo:
      "Apply balanced nutrients based on soil testing and crop requirements.",

    irrigationInfo:
      "Provide irrigation at suitable crop stages while avoiding waterlogging.",

    pestInfo:
      "Aphids and other sucking pests may occur.",

    diseaseInfo:
      "Powdery mildew and fungal diseases may occur.",

    preventionInfo:
      "Use healthy seed, maintain proper spacing and monitor disease development.",

    expectedYield: {
      min: 4,
      max: 8,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest seed umbels when they reach appropriate maturity and colour.",

    isActive: true
  },

  // =====================================================
  // 7. Fenugreek
  // =====================================================
  {
    name: "Fenugreek",
    localNames: ["मेथी", "मेथी"],
    description:
      "Fenugreek is grown as a leafy vegetable and seed spice crop.",
    generalInformation:
      "Fenugreek can be cultivated for fresh leaves or mature seeds. It is commonly grown during the cool season.",
    category: "spice",

    image: {
      url: "",
      alt: "Fenugreek crop with green leaves",
      searchTerm: "fenugreek methi crop India"
    },

    suitableSoils: [
      "loam",
      "sandy loam",
      "well-drained soils"
    ],

    suitableSeasons: ["rabi"],

    suitableRegions: [
      "Rajasthan",
      "Gujarat",
      "Madhya Pradesh",
      "Maharashtra"
    ],

    temperature: {
      min: 10,
      max: 25
    },

    rainfall: {
      min: 30,
      max: 60
    },

    waterRequirement: "low",

    climate:
      "Cool and relatively dry conditions are suitable.",

    sowingMonths: [10, 11, 12],

    durationDays: {
      min: 90,
      max: 140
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
      "Sow quality seed in well-prepared soil. For leafy production, harvesting can begin at an earlier stage.",

    fertilizerInfo:
      "Use soil-test-based balanced nutrition. Organic manure can support soil health.",

    irrigationInfo:
      "Provide light irrigation at suitable intervals and avoid excessive moisture.",

    pestInfo:
      "Aphids and other sucking pests may occur.",

    diseaseInfo:
      "Powdery mildew and root diseases may occur.",

    preventionInfo:
      "Use healthy seed, crop rotation, proper drainage and field sanitation.",

    expectedYield: {
      min: 2,
      max: 5,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest young leaves for vegetable use or mature plants for seed production.",

    isActive: true
  },

  // =====================================================
  // 8. Black Pepper
  // =====================================================
  {
    name: "Black Pepper",
    localNames: ["काली मिर्च", "काळी मिरी"],
    description:
      "Black pepper is an important perennial spice vine cultivated in humid tropical regions.",
    generalInformation:
      "Black pepper is a climbing perennial vine generally trained on suitable support trees or standards.",
    category: "spice",

    image: {
      url: "",
      alt: "Black pepper vine with pepper spikes",
      searchTerm: "black pepper plantation India"
    },

    suitableSoils: [
      "forest loam",
      "lateritic loam",
      "well-drained loam"
    ],

    suitableSeasons: ["kharif"],

    suitableRegions: [
      "Kerala",
      "Karnataka",
      "Tamil Nadu",
      "Northeastern India"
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
      "Warm humid tropical climate with high rainfall and partial shade is generally suitable.",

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
      "Use healthy rooted cuttings from recommended varieties and provide suitable support.",

    fertilizerInfo:
      "Apply organic manure and balanced fertilizers according to soil testing and local pepper recommendations.",

    irrigationInfo:
      "Maintain adequate soil moisture during dry periods, particularly for young vines.",

    pestInfo:
      "Pollu beetle, scale insects and other pests may occur.",

    diseaseInfo:
      "Quick wilt, slow decline and leaf diseases may occur.",

    preventionInfo:
      "Ensure good drainage, use healthy planting material, maintain field sanitation and monitor vines regularly.",

    expectedYield: {
      min: null,
      max: null,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest pepper spikes at the appropriate maturity stage and process according to market requirements.",

    isActive: true
  },

  // =====================================================
  // 9. Cardamom
  // =====================================================
  {
    name: "Cardamom",
    localNames: ["इलायची", "वेलदोडा"],
    description:
      "Cardamom is a high-value perennial spice crop requiring humid and shaded conditions.",
    generalInformation:
      "Cardamom is primarily cultivated in high-rainfall areas under partial shade. It is harvested for its aromatic capsules.",
    category: "spice",

    image: {
      url: "",
      alt: "Cardamom plants with green capsules",
      searchTerm: "cardamom plantation India"
    },

    suitableSoils: [
      "forest loam",
      "rich loam",
      "well-drained soils"
    ],

    suitableSeasons: ["kharif"],

    suitableRegions: [
      "Kerala",
      "Karnataka",
      "Tamil Nadu",
      "Northeastern India"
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
      "Cool humid tropical conditions with shade and high rainfall are suitable.",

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
      unit: "plants/acre"
    },

    sowingInfo:
      "Use healthy planting material and establish plants under suitable shade and moisture conditions.",

    fertilizerInfo:
      "Apply organic manure and balanced nutrients based on soil testing and local recommendations.",

    irrigationInfo:
      "Maintain adequate soil moisture during dry periods while avoiding prolonged waterlogging.",

    pestInfo:
      "Shoot/capsule borers and thrips may occur.",

    diseaseInfo:
      "Rhizome rot and viral diseases may occur.",

    preventionInfo:
      "Use healthy planting material, maintain shade management, drainage and regular disease monitoring.",

    expectedYield: {
      min: null,
      max: null,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest mature green capsules at suitable intervals to maintain quality.",

    isActive: true
  },

  // =====================================================
  // 10. Clove
  // =====================================================
  {
    name: "Clove",
    localNames: ["लवंग", "लवंग"],
    description:
      "Clove is a perennial spice crop cultivated in warm humid regions.",
    generalInformation:
      "Clove is grown mainly for its unopened flower buds, which are dried and used as a spice.",
    category: "spice",

    image: {
      url: "",
      alt: "Clove tree with flower buds",
      searchTerm: "clove tree plantation India"
    },

    suitableSoils: [
      "deep loam",
      "lateritic loam",
      "well-drained soils"
    ],

    suitableSeasons: ["kharif"],

    suitableRegions: [
      "Kerala",
      "Tamil Nadu",
      "Karnataka"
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
      "Warm humid tropical conditions with adequate rainfall are suitable.",

    sowingMonths: [6, 7, 8],

    durationDays: {
      min: 1825,
      max: 3650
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
      "Use healthy nursery plants and establish them in well-drained soils under suitable climatic conditions.",

    fertilizerInfo:
      "Apply organic manure and balanced nutrients according to soil testing and tree age.",

    irrigationInfo:
      "Provide irrigation during prolonged dry periods, especially for young trees.",

    pestInfo:
      "Stem borers, scale insects and other pests may occur.",

    diseaseInfo:
      "Leaf spot and fungal diseases may occur.",

    preventionInfo:
      "Maintain sanitation, suitable shade and drainage, and monitor trees regularly.",

    expectedYield: {
      min: null,
      max: null,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest unopened flower buds before they fully open and dry them properly.",

    isActive: true
  },

  // =====================================================
  // 11. Cinnamon
  // =====================================================
  {
    name: "Cinnamon",
    localNames: ["दालचिनी", "दालचिनी"],
    description:
      "Cinnamon is a perennial spice crop grown for its aromatic bark.",
    generalInformation:
      "Cinnamon is cultivated mainly in warm humid areas. The bark is harvested and processed as a spice.",
    category: "spice",

    image: {
      url: "",
      alt: "Cinnamon tree and cinnamon bark",
      searchTerm: "cinnamon plantation India"
    },

    suitableSoils: [
      "sandy loam",
      "lateritic",
      "well-drained loam"
    ],

    suitableSeasons: ["kharif"],

    suitableRegions: [
      "Kerala",
      "Karnataka",
      "Tamil Nadu"
    ],

    temperature: {
      min: 20,
      max: 35
    },

    rainfall: {
      min: 125,
      max: 250
    },

    waterRequirement: "medium",

    climate:
      "Warm humid tropical climate with adequate rainfall is generally suitable.",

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
      "Use healthy nursery plants and establish them in suitable warm humid conditions.",

    fertilizerInfo:
      "Apply organic manure and balanced nutrients according to soil testing and plant age.",

    irrigationInfo:
      "Provide irrigation during prolonged dry periods while maintaining good drainage.",

    pestInfo:
      "Bark and leaf-feeding pests may occur.",

    diseaseInfo:
      "Leaf spot and fungal diseases may occur.",

    preventionInfo:
      "Maintain field sanitation, proper drainage and regular crop monitoring.",

    expectedYield: {
      min: null,
      max: null,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest suitable shoots and process the bark according to recommended practices.",

    isActive: true
  },

  // =====================================================
  // 12. Nutmeg
  // =====================================================
  {
    name: "Nutmeg",
    localNames: ["जायफल", "जायफळ"],
    description:
      "Nutmeg is a perennial tropical spice crop producing nutmeg seed and mace.",
    generalInformation:
      "Nutmeg is cultivated in warm humid regions and produces two valuable spice products: the seed and mace.",
    category: "spice",

    image: {
      url: "",
      alt: "Nutmeg tree with nutmeg fruits",
      searchTerm: "nutmeg tree plantation India"
    },

    suitableSoils: [
      "deep loam",
      "lateritic loam",
      "well-drained soils"
    ],

    suitableSeasons: ["kharif"],

    suitableRegions: [
      "Kerala",
      "Tamil Nadu",
      "Karnataka"
    ],

    temperature: {
      min: 20,
      max: 30
    },

    rainfall: {
      min: 150,
      max: 300
    },

    waterRequirement: "high",

    climate:
      "Warm humid tropical conditions with adequate rainfall and partial shade are suitable.",

    sowingMonths: [6, 7, 8],

    durationDays: {
      min: 1825,
      max: 3650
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
      "Use healthy nursery plants and establish them in suitable humid conditions with adequate drainage.",

    fertilizerInfo:
      "Apply organic manure and balanced fertilizers according to soil testing and tree age.",

    irrigationInfo:
      "Provide irrigation during dry periods, particularly to young plants.",

    pestInfo:
      "Scale insects and other pests may occur.",

    diseaseInfo:
      "Fruit rot, leaf spot and other fungal diseases may occur.",

    preventionInfo:
      "Maintain sanitation, good drainage and regular monitoring.",

    expectedYield: {
      min: null,
      max: null,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest mature fruits and separate the seed and mace carefully for processing.",

    isActive: true
  },

  // =====================================================
  // 13. Star Anise
  // =====================================================
  {
    name: "Star Anise",
    localNames: ["चक्रफूल", "Star Anise"],
    description:
      "Star anise is an aromatic spice obtained from the dried fruit of a perennial tree.",
    generalInformation:
      "Star anise requires specific climatic conditions and is mainly cultivated in limited areas. It should not be confused with unrelated toxic species.",
    category: "spice",

    image: {
      url: "",
      alt: "Star anise fruits and tree",
      searchTerm: "star anise spice fruit India"
    },

    suitableSoils: [
      "deep loam",
      "well-drained forest soil"
    ],

    suitableSeasons: ["kharif"],

    suitableRegions: [
      "Northeastern India"
    ],

    temperature: {
      min: 15,
      max: 30
    },

    rainfall: {
      min: 150,
      max: 250
    },

    waterRequirement: "high",

    climate:
      "Humid subtropical to tropical conditions are suitable in appropriate regions.",

    sowingMonths: [6, 7, 8],

    durationDays: {
      min: 1825,
      max: 3650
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
      "Use correctly identified planting material from reliable sources and establish only in suitable regions.",

    fertilizerInfo:
      "Apply organic manure and balanced nutrients based on soil conditions and local recommendations.",

    irrigationInfo:
      "Maintain adequate moisture during establishment and dry periods.",

    pestInfo:
      "Scale insects and leaf-feeding pests may occur.",

    diseaseInfo:
      "Root and leaf fungal diseases may occur.",

    preventionInfo:
      "Use authentic planting material, maintain drainage and monitor regularly.",

    expectedYield: {
      min: null,
      max: null,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest mature fruits and dry them carefully for spice use.",

    isActive: true
  },

  // =====================================================
  // 14. Ajwain
  // =====================================================
  {
    name: "Ajwain",
    localNames: ["अजवाइन", "ओवा"],
    description:
      "Ajwain is an important seed spice crop cultivated mainly during the cool season.",
    generalInformation:
      "Ajwain is grown for its aromatic seeds, which are used as a spice and in traditional food preparations.",
    category: "spice",

    image: {
      url: "",
      alt: "Ajwain crop with seed umbels",
      searchTerm: "ajwain carom seed crop India"
    },

    suitableSoils: [
      "sandy loam",
      "loam",
      "well-drained soils"
    ],

    suitableSeasons: ["rabi"],

    suitableRegions: [
      "Rajasthan",
      "Gujarat",
      "Madhya Pradesh",
      "Maharashtra"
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
      "Cool and relatively dry conditions are suitable for seed production.",

    sowingMonths: [10, 11],

    durationDays: {
      min: 120,
      max: 160
    },

    spacing: {
      row: 30,
      plant: 15,
      unit: "cm"
    },

    seedRate: {
      value: 2,
      unit: "kg/acre"
    },

    sowingInfo:
      "Sow quality seed in well-prepared soil during the recommended rabi period.",

    fertilizerInfo:
      "Apply balanced nutrients based on soil testing and crop requirement.",

    irrigationInfo:
      "Provide light irrigation according to soil moisture and avoid excessive water.",

    pestInfo:
      "Aphids and other sucking pests may occur.",

    diseaseInfo:
      "Wilt and fungal leaf diseases may occur.",

    preventionInfo:
      "Use healthy seed, proper spacing, crop rotation and field sanitation.",

    expectedYield: {
      min: 2,
      max: 5,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest mature seed heads when they attain appropriate maturity and dry them before threshing.",

    isActive: true
  },

  // =====================================================
  // 15. Garlic
  // =====================================================
  // {
  //   name: "Garlic",
  //   localNames: ["लहसुन", "लसूण"],
  //   description:
  //     "Garlic is an important bulb spice crop cultivated mainly during the cool season.",
  //   generalInformation:
  //     "Garlic is cultivated for its bulbs and is an important spice and commercial crop in India.",
  //   category: "spice",

  //   image: {
  //     url: "",
  //     alt: "Garlic crop with garlic bulbs",
  //     searchTerm: "garlic crop field India"
  //   },

  //   suitableSoils: [
  //     "loam",
  //     "sandy loam",
  //     "well-drained black soil"
  //   ],

  //   suitableSeasons: ["rabi"],

  //   suitableRegions: [
  //     "Madhya Pradesh",
  //     "Rajasthan",
  //     "Gujarat",
  //     "Maharashtra",
  //     "Uttar Pradesh"
  //   ],

  //   temperature: {
  //     min: 12,
  //     max: 25
  //   },

  //   rainfall: {
  //     min: 40,
  //     max: 75
  //   },

  //   waterRequirement: "medium",

  //   climate:
  //     "Cool conditions during vegetative growth and relatively dry conditions near maturity are favorable.",

  //   sowingMonths: [10, 11],

  //   durationDays: {
  //     min: 120,
  //     max: 180
  //   },

  //   spacing: {
  //     row: 15,
  //     plant: 10,
  //     unit: "cm"
  //   },

  //   seedRate: {
  //     value: 250,
  //     unit: "kg/acre"
  //   },

  //   sowingInfo:
  //     "Plant healthy cloves of recommended varieties in well-prepared soil.",

  //   fertilizerInfo:
  //     "Apply organic manure and balanced fertilizers according to soil testing.",

  //   irrigationInfo:
  //     "Provide regular light irrigation during growth and reduce irrigation as bulbs mature.",

  //   pestInfo:
  //     "Thrips, mites and other sucking pests may occur.",

  //   diseaseInfo:
  //     "Purple blotch, basal rot and other fungal diseases may occur.",

  //   preventionInfo:
  //     "Use healthy cloves, crop rotation, proper spacing, field sanitation and balanced irrigation.",

  //   expectedYield: {
  //     min: 30,
  //     max: 60,
  //     unit: "quintal/acre"
  //   },

  //   harvestInfo:
  //     "Harvest when leaves turn yellow and dry and bulbs attain suitable maturity.",

  //   isActive: true
  // },

  // =====================================================
  // 16. Onion
  // =====================================================
  // {
  //   name: "Onion",
  //   localNames: ["प्याज", "कांदा"],
  //   description:
  //     "Onion is an important bulb crop and major commercial spice crop in India.",
  //   generalInformation:
  //     "Onion is cultivated in different seasons depending on region. Proper irrigation and curing are important for bulb quality and storage.",
  //   category: "spice",

  //   image: {
  //     url: "",
  //     alt: "Onion crop with mature onion bulbs",
  //     searchTerm: "onion crop field India"
  //   },

  //   suitableSoils: [
  //     "sandy loam",
  //     "loam",
  //     "well-drained black soil"
  //   ],

  //   suitableSeasons: [
  //     "rabi",
  //     "kharif"
  //   ],

  //   suitableRegions: [
  //     "Maharashtra",
  //     "Karnataka",
  //     "Gujarat",
  //     "Madhya Pradesh",
  //     "Rajasthan"
  //   ],

  //   temperature: {
  //     min: 13,
  //     max: 30
  //   },

  //   rainfall: {
  //     min: 50,
  //     max: 100
  //   },

  //   waterRequirement: "medium",

  //   climate:
  //     "Moderate temperatures during bulb development and dry weather near maturity are desirable.",

  //   sowingMonths: [6, 10, 11, 12],

  //   durationDays: {
  //     min: 120,
  //     max: 180
  //   },

  //   spacing: {
  //     row: 15,
  //     plant: 10,
  //     unit: "cm"
  //   },

  //   seedRate: {
  //     value: 4,
  //     unit: "kg/acre"
  //   },

  //   sowingInfo:
  //     "Raise healthy seedlings and transplant them at suitable age and spacing according to the season and variety.",

  //   fertilizerInfo:
  //     "Apply balanced nutrients according to soil testing and local onion recommendations.",

  //   irrigationInfo:
  //     "Provide regular irrigation during bulb development and stop irrigation appropriately before harvest.",

  //   pestInfo:
  //     "Thrips, onion maggot and other pests may occur.",

  //   diseaseInfo:
  //     "Purple blotch, basal rot and downy mildew may occur.",

  //   preventionInfo:
  //     "Use healthy planting material, crop rotation, proper irrigation and field sanitation.",

  //   expectedYield: {
  //     min: 60,
  //     max: 120,
  //     unit: "quintal/acre"
  //   },

  //   harvestInfo:
  //     "Harvest when tops fall and bulbs reach suitable maturity. Cure bulbs properly before storage.",

  //   isActive: true
  // },

  // =====================================================
  // 17. Asafoetida
  // =====================================================
  {
    name: "Asafoetida",
    localNames: ["हींग", "Hing"],
    description:
      "Asafoetida is a high-value spice obtained from the resin of Ferula species.",
    generalInformation:
      "Asafoetida cultivation is specialized and requires suitable cold and dry high-altitude conditions. It is a relatively new crop for selected Indian regions.",
    category: "spice",

    image: {
      url: "",
      alt: "Asafoetida Ferula plant",
      searchTerm: "asafoetida hing Ferula plant India"
    },

    suitableSoils: [
      "sandy loam",
      "well-drained loam"
    ],

    suitableSeasons: ["rabi"],

    suitableRegions: [
      "Himachal Pradesh",
      "Ladakh",
      "Uttarakhand"
    ],

    temperature: {
      min: 5,
      max: 25
    },

    rainfall: {
      min: 20,
      max: 60
    },

    waterRequirement: "low",

    climate:
      "Cold dry high-altitude conditions with well-drained soils are suitable.",

    sowingMonths: [10, 11],

    durationDays: {
      min: 1095,
      max: 1825
    },

    spacing: {
      row: 100,
      plant: 50,
      unit: "cm"
    },

    seedRate: {
      value: null,
      unit: "kg/acre"
    },

    sowingInfo:
      "Use authentic planting material from authorized sources and follow region-specific cultivation recommendations.",

    fertilizerInfo:
      "Apply nutrients according to soil testing and local recommendations.",

    irrigationInfo:
      "Water requirement is relatively low. Avoid excessive irrigation and waterlogging.",

    pestInfo:
      "Pest pressure may vary by production region.",

    diseaseInfo:
      "Root and soil-borne diseases may occur under unsuitable drainage conditions.",

    preventionInfo:
      "Use quality planting material, proper drainage and regular field monitoring.",

    expectedYield: {
      min: null,
      max: null,
      unit: "kg/acre"
    },

    harvestInfo:
      "Resin production requires several years and specialized harvesting practices.",

    isActive: true
  },

  // =====================================================
  // 18. Saffron
  // =====================================================
  {
    name: "Saffron",
    localNames: ["केसर", "Kesar"],
    description:
      "Saffron is a high-value spice obtained from the dried stigmas of Crocus sativus flowers.",
    generalInformation:
      "Saffron requires specific cool climatic conditions and is cultivated commercially in selected areas of India, especially Kashmir.",
    category: "spice",

    image: {
      url: "",
      alt: "Saffron flowers with red stigmas",
      searchTerm: "saffron field Kashmir India"
    },

    suitableSoils: [
      "well-drained loam",
      "sandy loam"
    ],

    suitableSeasons: ["rabi"],

    suitableRegions: [
      "Jammu and Kashmir"
    ],

    temperature: {
      min: 5,
      max: 25
    },

    rainfall: {
      min: 30,
      max: 60
    },

    waterRequirement: "low",

    climate:
      "Cool temperate conditions with a relatively dry period during flowering are suitable.",

    sowingMonths: [8, 9],

    durationDays: {
      min: 90,
      max: 150
    },

    spacing: {
      row: 20,
      plant: 10,
      unit: "cm"
    },

    seedRate: {
      value: null,
      unit: "kg/acre"
    },

    sowingInfo:
      "Plant healthy saffron corms in well-drained soil during the recommended planting period.",

    fertilizerInfo:
      "Apply organic manure and nutrients according to soil testing and local recommendations.",

    irrigationInfo:
      "Saffron generally requires limited irrigation. Avoid waterlogging and excessive moisture.",

    pestInfo:
      "Rodents and soil pests may damage corms.",

    diseaseInfo:
      "Corm rot and fungal diseases may occur.",

    preventionInfo:
      "Use healthy corms, proper drainage, crop sanitation and suitable field management.",

    expectedYield: {
      min: null,
      max: null,
      unit: "kg/acre"
    },

    harvestInfo:
      "Collect flowers during the flowering period and carefully separate and dry the red stigmas.",

    isActive: true
  }
];

module.exports = spices;