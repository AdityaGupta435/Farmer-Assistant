const oilseeds = [
  // =====================================================
  // 1. Soybean
  // =====================================================
  {
    name: "Soybean",
    localNames: ["सोयाबीन", "सोयाबीन"],
    description:
      "Soybean is an important Kharif oilseed and protein-rich crop widely cultivated in India.",
    generalInformation:
      "Soybean is mainly grown during the Kharif season. It is an important source of edible oil and plant protein and is widely used in crop rotations.",
    category: "oilseed",

    image: {
      url: "https://images.unsplash.com/photo-1607305387299-a3d9611cd469",
      alt: "Soybean crop",
      searchTerm: "soybean crop India",
    },

    suitableSoils: [
      "well-drained loamy",
      "black",
      "alluvial",
    ],

    suitableSeasons: ["kharif"],

    suitableRegions: [
      "Maharashtra",
      "Madhya Pradesh",
      "Rajasthan",
      "Karnataka",
      "Telangana",
    ],

    temperature: {
      min: 20,
      max: 30,
    },

    rainfall: {
      min: 60,
      max: 100,
    },

    waterRequirement: "medium",

    climate:
      "Warm growing conditions with adequate but well-distributed moisture are generally suitable.",

    sowingMonths: [6, 7],

    durationDays: {
      min: 90,
      max: 140,
    },

    spacing: {
      row: 45,
      plant: 5,
      unit: "cm",
    },

    seedRate: {
      value: 30,
      unit: "kg/acre",
    },

    sowingInfo:
      "Sow good-quality seed with the onset of suitable monsoon moisture. Timely sowing and proper plant population are important.",

    fertilizerInfo:
      "Use soil-test-based nutrient management. Phosphorus, sulfur and other nutrients should be applied according to local recommendations.",

    irrigationInfo:
      "Soybean is commonly rainfed but is sensitive to both prolonged drought and waterlogging. Ensure proper field drainage.",

    pestInfo:
      "Stem fly, girdle beetle, defoliating caterpillars and sucking pests may affect soybean.",

    diseaseInfo:
      "Important diseases include yellow mosaic, rust, charcoal rot and other fungal diseases.",

    preventionInfo:
      "Use recommended varieties, healthy treated seed, crop rotation, proper drainage and regular pest monitoring.",

    expectedYield: {
      min: 6,
      max: 12,
      unit: "quintal/acre",
    },

    harvestInfo:
      "Harvest when most leaves have fallen and pods are mature and dry. Avoid unnecessary delay to reduce shattering losses.",

    isActive: true,
  },

  // =====================================================
  // 2. Groundnut
  // =====================================================
  {
    name: "Groundnut",
    localNames: ["मूंगफली", "शेंगदाणा", "Peanut"],
    description:
      "Groundnut is an important oilseed and food crop cultivated in several parts of India.",
    generalInformation:
      "Groundnut is grown mainly during Kharif and in some regions during other suitable seasons. It is an important source of edible oil and protein.",
    category: "oilseed",

    image: {
      url: "https://images.unsplash.com/photo-1567892737950-30c4db37cd89",
      alt: "Groundnut crop",
      searchTerm: "groundnut peanut crop India",
    },

    suitableSoils: [
      "sandy loam",
      "loam",
      "well-drained red soil",
    ],

    suitableSeasons: [
      "kharif",
      "rabi",
      "summer",
    ],

    suitableRegions: [
      "Gujarat",
      "Andhra Pradesh",
      "Tamil Nadu",
      "Karnataka",
      "Maharashtra",
    ],

    temperature: {
      min: 25,
      max: 35,
    },

    rainfall: {
      min: 50,
      max: 100,
    },

    waterRequirement: "medium",

    climate:
      "Warm climate with adequate moisture and loose, well-drained soil is suitable.",

    sowingMonths: [6, 7, 10, 11, 1, 2],

    durationDays: {
      min: 100,
      max: 140,
    },

    spacing: {
      row: 30,
      plant: 10,
      unit: "cm",
    },

    seedRate: {
      value: 40,
      unit: "kg/acre",
    },

    sowingInfo:
      "Use quality seed and sow in suitable soil moisture. Good soil tilth is important because pods develop underground.",

    fertilizerInfo:
      "Apply nutrients according to soil-test results. Calcium and sulfur management can be important for pod development depending on soil conditions.",

    irrigationInfo:
      "Maintain adequate moisture during flowering, pegging and pod development. Avoid waterlogging.",

    pestInfo:
      "Groundnut leaf miner, tobacco caterpillar, thrips and white grubs may cause damage.",

    diseaseInfo:
      "Tikka/leaf spot, rust, stem rot and other diseases may occur.",

    preventionInfo:
      "Use healthy seed, crop rotation, proper field sanitation and regular monitoring. Follow locally recommended integrated pest management.",

    expectedYield: {
      min: 8,
      max: 15,
      unit: "quintal/acre",
    },

    harvestInfo:
      "Harvest when pods are mature and kernels have developed properly. Dry pods to safe moisture before storage.",

    isActive: true,
  },

  // =====================================================
  // 3. Sunflower
  // =====================================================
  {
    name: "Sunflower",
    localNames: ["सूरजमुखी", "Sunflower"],
    description:
      "Sunflower is an important oilseed crop valued for its edible oil.",
    generalInformation:
      "Sunflower can be cultivated in different seasons depending on the region. It is relatively adaptable and has a comparatively short crop duration.",
    category: "oilseed",

    image: {
      url: "https://images.unsplash.com/photo-1597848212624-e19e7a6b4e3a",
      alt: "Sunflower crop",
      searchTerm: "sunflower crop India",
    },

    suitableSoils: [
      "loam",
      "black",
      "red loam",
    ],

    suitableSeasons: [
      "kharif",
      "rabi",
      "summer",
    ],

    suitableRegions: [
      "Karnataka",
      "Maharashtra",
      "Telangana",
      "Andhra Pradesh",
      "Haryana",
    ],

    temperature: {
      min: 20,
      max: 30,
    },

    rainfall: {
      min: 50,
      max: 75,
    },

    waterRequirement: "medium",

    climate:
      "Warm conditions with adequate moisture during establishment and reproductive stages are suitable.",

    sowingMonths: [6, 7, 10, 11, 1, 2],

    durationDays: {
      min: 90,
      max: 120,
    },

    spacing: {
      row: 45,
      plant: 20,
      unit: "cm",
    },

    seedRate: {
      value: 2,
      unit: "kg/acre",
    },

    sowingInfo:
      "Use certified or quality seed and maintain recommended plant spacing for the selected variety.",

    fertilizerInfo:
      "Apply fertilizers according to soil-test results and local recommendations. Nitrogen and phosphorus management should be balanced.",

    irrigationInfo:
      "Provide adequate moisture during flowering and seed development. Avoid excessive irrigation.",

    pestInfo:
      "Head borer, capitulum pests and sucking insects may affect sunflower.",

    diseaseInfo:
      "Downy mildew, Alternaria leaf spot and other fungal diseases may occur.",

    preventionInfo:
      "Use recommended varieties, healthy seed, crop rotation and regular disease and pest monitoring.",

    expectedYield: {
      min: 5,
      max: 10,
      unit: "quintal/acre",
    },

    harvestInfo:
      "Harvest when the back of the head turns yellow-brown and seeds reach appropriate maturity.",

    isActive: true,
  },

  // =====================================================
  // 4. Sesame
  // =====================================================
  {
    name: "Sesame",
    localNames: ["तिल", "तीळ", "Til"],
    description:
      "Sesame is an important oilseed crop adapted to warm conditions and relatively low moisture.",
    generalInformation:
      "Sesame is mainly cultivated during Kharif and in suitable regions during other seasons. It is valued for its high-quality edible oil and seeds.",
    category: "oilseed",

    image: {
      url: "https://images.unsplash.com/photo-1615485925600-97237c4fc1ec",
      alt: "Sesame seeds and plant",
      searchTerm: "sesame crop India",
    },

    suitableSoils: [
      "sandy loam",
      "loam",
      "well-drained red soil",
    ],

    suitableSeasons: [
      "kharif",
      "summer",
    ],

    suitableRegions: [
      "Gujarat",
      "Rajasthan",
      "Maharashtra",
      "Madhya Pradesh",
      "Uttar Pradesh",
    ],

    temperature: {
      min: 25,
      max: 35,
    },

    rainfall: {
      min: 40,
      max: 60,
    },

    waterRequirement: "low",

    climate:
      "Warm climate with moderate rainfall and good drainage is suitable.",

    sowingMonths: [6, 7, 2, 3],

    durationDays: {
      min: 80,
      max: 120,
    },

    spacing: {
      row: 30,
      plant: 10,
      unit: "cm",
    },

    seedRate: {
      value: 2,
      unit: "kg/acre",
    },

    sowingInfo:
      "Sow small seed uniformly in a well-prepared seedbed. Avoid deep sowing because sesame seed is small.",

    fertilizerInfo:
      "Use soil-test-based nutrient management. Balanced nitrogen, phosphorus and sulfur can support crop development.",

    irrigationInfo:
      "Sesame generally has a low water requirement. Avoid excessive irrigation and waterlogging.",

    pestInfo:
      "Leaf roller, capsule borer, gall fly and sucking pests may occur.",

    diseaseInfo:
      "Phyllody, leaf spot, wilt and other diseases may occur.",

    preventionInfo:
      "Use healthy seed, recommended varieties, crop rotation, field sanitation and regular crop monitoring.",

    expectedYield: {
      min: 2,
      max: 5,
      unit: "quintal/acre",
    },

    harvestInfo:
      "Harvest when lower capsules mature and plants begin to turn yellow. Dry plants properly before threshing.",

    isActive: true,
  },

  // =====================================================
  // 5. Mustard
  // =====================================================
  {
    name: "Mustard",
    localNames: ["सरसों", "मोहरी", "Mohri"],
    description:
      "Mustard is one of the major Rabi oilseed crops in India.",
    generalInformation:
      "Mustard is primarily cultivated during the Rabi season. It is an important source of edible oil and is well adapted to cool-season conditions.",
    category: "oilseed",

    image: {
      url: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6",
      alt: "Mustard flowering crop",
      searchTerm: "mustard crop India",
    },

    suitableSoils: [
      "loam",
      "sandy loam",
      "alluvial",
    ],

    suitableSeasons: ["rabi"],

    suitableRegions: [
      "Rajasthan",
      "Haryana",
      "Uttar Pradesh",
      "Madhya Pradesh",
      "Maharashtra",
    ],

    temperature: {
      min: 10,
      max: 25,
    },

    rainfall: {
      min: 30,
      max: 50,
    },

    waterRequirement: "low",

    climate:
      "Cool and relatively dry conditions are generally suitable for mustard.",

    sowingMonths: [10, 11],

    durationDays: {
      min: 110,
      max: 150,
    },

    spacing: {
      row: 30,
      plant: 10,
      unit: "cm",
    },

    seedRate: {
      value: 2,
      unit: "kg/acre",
    },

    sowingInfo:
      "Timely sowing during the locally recommended Rabi window is important. Use good-quality seed and maintain proper plant population.",

    fertilizerInfo:
      "Apply nutrients according to soil-test results. Sulfur is particularly important in oilseed production where soil supply is inadequate.",

    irrigationInfo:
      "Provide irrigation according to soil moisture and local recommendations, especially at critical growth stages. Avoid waterlogging.",

    pestInfo:
      "Mustard aphid, painted bug and sawfly may cause damage.",

    diseaseInfo:
      "Alternaria blight, white rust and downy mildew may occur.",

    preventionInfo:
      "Use recommended varieties, crop rotation, healthy seed, balanced nutrition and regular field monitoring.",

    expectedYield: {
      min: 5,
      max: 10,
      unit: "quintal/acre",
    },

    harvestInfo:
      "Harvest when siliquae turn yellow and seeds mature. Avoid excessive delay because mature pods may shatter.",

    isActive: true,
  },

  // =====================================================
  // 6. Rapeseed
  // =====================================================
  {
    name: "Rapeseed",
    localNames: ["राई", "Rapeseed"],
    description:
      "Rapeseed is a cool-season oilseed crop cultivated mainly during Rabi.",
    generalInformation:
      "Rapeseed belongs to the Brassica group and is grown for edible oil and seed. Production practices vary according to species and variety.",
    category: "oilseed",

    image: {
      url: "https://images.unsplash.com/photo-1473445361085-b9a07f55608b",
      alt: "Rapeseed flowering crop",
      searchTerm: "rapeseed crop India",
    },

    suitableSoils: [
      "loam",
      "sandy loam",
      "alluvial",
    ],

    suitableSeasons: ["rabi"],

    suitableRegions: [
      "Rajasthan",
      "Uttar Pradesh",
      "Haryana",
      "Madhya Pradesh",
      "Bihar",
    ],

    temperature: {
      min: 10,
      max: 25,
    },

    rainfall: {
      min: 30,
      max: 50,
    },

    waterRequirement: "low",

    climate:
      "Cool and relatively dry conditions are generally suitable.",

    sowingMonths: [10, 11],

    durationDays: {
      min: 100,
      max: 150,
    },

    spacing: {
      row: 30,
      plant: 10,
      unit: "cm",
    },

    seedRate: {
      value: 2,
      unit: "kg/acre",
    },

    sowingInfo:
      "Use regionally recommended rapeseed varieties and sow during the appropriate Rabi window.",

    fertilizerInfo:
      "Apply balanced nutrients based on soil testing. Sulfur can be important for oilseed crops where deficient.",

    irrigationInfo:
      "Provide irrigation according to soil moisture and crop stage. Avoid waterlogging.",

    pestInfo:
      "Aphids and other Brassica insect pests may occur.",

    diseaseInfo:
      "Alternaria blight, white rust and other diseases may occur.",

    preventionInfo:
      "Use healthy seed, recommended varieties, crop rotation, balanced nutrition and regular pest monitoring.",

    expectedYield: {
      min: 4,
      max: 9,
      unit: "quintal/acre",
    },

    harvestInfo:
      "Harvest when most siliquae are mature and seeds have reached the appropriate stage.",

    isActive: true,
  },

  // =====================================================
  // 7. Safflower
  // =====================================================
  {
    name: "Safflower",
    localNames: ["करडई", "कुसुम", "Kardi"],
    description:
      "Safflower is a relatively drought-tolerant Rabi oilseed crop important in dryland farming.",
    generalInformation:
      "Safflower is cultivated mainly during Rabi and is particularly suitable for moisture-limited farming systems. Its seeds are used for oil production.",
    category: "oilseed",

    image: {
      url: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e",
      alt: "Safflower crop",
      searchTerm: "safflower crop India",
    },

    suitableSoils: [
      "black",
      "clay loam",
      "well-drained loam",
    ],

    suitableSeasons: ["rabi"],

    suitableRegions: [
      "Maharashtra",
      "Karnataka",
      "Telangana",
      "Madhya Pradesh",
    ],

    temperature: {
      min: 15,
      max: 30,
    },

    rainfall: {
      min: 30,
      max: 60,
    },

    waterRequirement: "low",

    climate:
      "Cool to moderate Rabi conditions and limited moisture are suitable.",

    sowingMonths: [10, 11],

    durationDays: {
      min: 120,
      max: 160,
    },

    spacing: {
      row: 45,
      plant: 20,
      unit: "cm",
    },

    seedRate: {
      value: 8,
      unit: "kg/acre",
    },

    sowingInfo:
      "Timely sowing with suitable soil moisture is important. Use locally recommended varieties.",

    fertilizerInfo:
      "Apply nutrients according to soil-test results and local recommendations. Avoid excessive nitrogen.",

    irrigationInfo:
      "Safflower is relatively drought tolerant. Supplemental irrigation can help where moisture becomes limiting, but waterlogging should be avoided.",

    pestInfo:
      "Safflower aphid and capsule pests may cause damage.",

    diseaseInfo:
      "Alternaria leaf spot, wilt and rust may occur.",

    preventionInfo:
      "Use recommended varieties, crop rotation, healthy seed, proper plant population and regular pest monitoring.",

    expectedYield: {
      min: 3,
      max: 7,
      unit: "quintal/acre",
    },

    harvestInfo:
      "Harvest when plants and heads become dry and seeds are mature. Handle thorny types carefully.",

    isActive: true,
  },

  // =====================================================
  // 8. Linseed
  // =====================================================
  {
    name: "Linseed",
    localNames: ["अळशी", "जवस", "Alsi", "Javas"],
    description:
      "Linseed is a Rabi oilseed crop also known as flaxseed.",
    generalInformation:
      "Linseed is cultivated for oil and seed. It is generally grown during the cool Rabi season and is adapted to several soil types with suitable drainage.",
    category: "oilseed",

    image: {
      url: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5",
      alt: "Linseed flax crop",
      searchTerm: "linseed flax crop India",
    },

    suitableSoils: [
      "loam",
      "clay loam",
      "black soil",
    ],

    suitableSeasons: ["rabi"],

    suitableRegions: [
      "Madhya Pradesh",
      "Chhattisgarh",
      "Maharashtra",
      "Uttar Pradesh",
      "Bihar",
    ],

    temperature: {
      min: 15,
      max: 25,
    },

    rainfall: {
      min: 40,
      max: 60,
    },

    waterRequirement: "low",

    climate:
      "Cool and relatively dry weather is suitable for linseed.",

    sowingMonths: [10, 11],

    durationDays: {
      min: 100,
      max: 150,
    },

    spacing: {
      row: 25,
      plant: 5,
      unit: "cm",
    },

    seedRate: {
      value: 15,
      unit: "kg/acre",
    },

    sowingInfo:
      "Sow healthy seed during the locally recommended Rabi period. Maintain a fine and well-prepared seedbed.",

    fertilizerInfo:
      "Use soil-test-based nutrient management and apply balanced nutrients according to local recommendations.",

    irrigationInfo:
      "Provide limited irrigation when required by soil moisture conditions. Avoid excessive moisture.",

    pestInfo:
      "Aphids and other sucking pests may affect linseed.",

    diseaseInfo:
      "Wilt, rust and Alternaria blight may occur.",

    preventionInfo:
      "Use healthy seed, recommended varieties, crop rotation and field sanitation.",

    expectedYield: {
      min: 3,
      max: 6,
      unit: "quintal/acre",
    },

    harvestInfo:
      "Harvest when capsules and plants become sufficiently mature and dry. Dry seed properly before storage.",

    isActive: true,
  },

  // =====================================================
  // 9. Niger
  // =====================================================
  {
    name: "Niger",
    localNames: ["रामतिल", "Niger Seed"],
    description:
      "Niger is a minor oilseed crop cultivated mainly under rainfed conditions.",
    generalInformation:
      "Niger is a traditional oilseed crop suited to rainfed and relatively low-input farming systems. It is grown in selected regions of India.",
    category: "oilseed",

    image: {
      url: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6",
      alt: "Niger flowering crop",
      searchTerm: "niger seed crop India",
    },

    suitableSoils: [
      "light loam",
      "sandy loam",
      "well-drained soils",
    ],

    suitableSeasons: ["kharif"],

    suitableRegions: [
      "Chhattisgarh",
      "Madhya Pradesh",
      "Odisha",
      "Maharashtra",
      "Jharkhand",
    ],

    temperature: {
      min: 20,
      max: 30,
    },

    rainfall: {
      min: 50,
      max: 100,
    },

    waterRequirement: "low",

    climate:
      "Warm conditions with moderate rainfall and good drainage are suitable.",

    sowingMonths: [6, 7],

    durationDays: {
      min: 90,
      max: 120,
    },

    spacing: {
      row: 30,
      plant: 10,
      unit: "cm",
    },

    seedRate: {
      value: 2,
      unit: "kg/acre",
    },

    sowingInfo:
      "Sow with suitable monsoon moisture using locally recommended varieties.",

    fertilizerInfo:
      "Follow soil-test-based nutrient management and local recommendations.",

    irrigationInfo:
      "Usually grown under rainfed conditions. Avoid excessive irrigation and waterlogging.",

    pestInfo:
      "Common oilseed insect pests may occur.",

    diseaseInfo:
      "Leaf spots and other fungal diseases may occur depending on weather conditions.",

    preventionInfo:
      "Use healthy seed, crop rotation, field sanitation and regular crop monitoring.",

    expectedYield: {
      min: 2,
      max: 5,
      unit: "quintal/acre",
    },

    harvestInfo:
      "Harvest when heads mature and seeds are sufficiently developed. Dry seed properly before storage.",

    isActive: true,
  },

  // =====================================================
  // 10. Castor
  // =====================================================
  {
    name: "Castor",
    localNames: ["अरंडी", "एरंड", "Erand"],
    description:
      "Castor is an important industrial oilseed crop adapted to warm conditions.",
    generalInformation:
      "Castor is cultivated mainly in warm and relatively dry regions. Its oil has several industrial applications and the crop is important in semi-arid farming systems.",
    category: "oilseed",

    image: {
      url: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e",
      alt: "Castor plant",
      searchTerm: "castor crop India",
    },

    suitableSoils: [
      "sandy loam",
      "loam",
      "well-drained black soil",
    ],

    suitableSeasons: ["kharif"],

    suitableRegions: [
      "Gujarat",
      "Rajasthan",
      "Andhra Pradesh",
      "Telangana",
      "Maharashtra",
    ],

    temperature: {
      min: 20,
      max: 35,
    },

    rainfall: {
      min: 50,
      max: 100,
    },

    waterRequirement: "medium",

    climate:
      "Warm climate with moderate moisture and good drainage is suitable.",

    sowingMonths: [6, 7],

    durationDays: {
      min: 150,
      max: 240,
    },

    spacing: {
      row: 90,
      plant: 45,
      unit: "cm",
    },

    seedRate: {
      value: 4,
      unit: "kg/acre",
    },

    sowingInfo:
      "Use recommended varieties and sow with suitable soil moisture. Adequate spacing is important because castor plants can grow large.",

    fertilizerInfo:
      "Apply balanced nutrients based on soil testing and locally recommended practices.",

    irrigationInfo:
      "Castor can tolerate some moisture stress but responds to adequate moisture during critical stages. Avoid waterlogging.",

    pestInfo:
      "Semilooper, capsule borer and other defoliating pests may occur.",

    diseaseInfo:
      "Wilt, root rot and leaf spot diseases may occur.",

    preventionInfo:
      "Use healthy seed, crop rotation, field sanitation and integrated pest management practices.",

    expectedYield: {
      min: 6,
      max: 12,
      unit: "quintal/acre",
    },

    harvestInfo:
      "Harvest mature spikes in stages as capsules dry. Avoid unnecessary delay after maturity.",

    isActive: true,
  },

  // // =====================================================
  // // 11. Coconut
  // // =====================================================
  // {
  //   name: "Coconut",
  //   localNames: ["नारियल", "नारळ", "Coconut"],
  //   description:
  //     "Coconut is a perennial oilseed and plantation crop grown in tropical regions.",
  //   generalInformation:
  //     "Coconut is an important plantation crop providing coconut oil, food and other products. It requires a warm tropical climate and long-term management.",
  //   category: "oilseed",

  //   image: {
  //     url: "https://images.unsplash.com/photo-1504627298434-2119d6928e93",
  //     alt: "Coconut palm",
  //     searchTerm: "coconut crop India",
  //   },

  //   suitableSoils: [
  //     "sandy loam",
  //     "coastal alluvial",
  //     "well-drained loam",
  //   ],

  //   suitableSeasons: [
  //     "kharif",
  //     "rabi",
  //   ],

  //   suitableRegions: [
  //     "Kerala",
  //     "Karnataka",
  //     "Tamil Nadu",
  //     "Andhra Pradesh",
  //     "Maharashtra",
  //   ],

  //   temperature: {
  //     min: 20,
  //     max: 32,
  //   },

  //   rainfall: {
  //     min: 100,
  //     max: 200,
  //   },

  //   waterRequirement: "high",

  //   climate:
  //     "Warm humid tropical climate with adequate rainfall or irrigation is suitable.",

  //   sowingMonths: [6, 7, 8],

  //   durationDays: {
  //     min: 1095,
  //     max: 1460,
  //   },

  //   spacing: {
  //     row: 750,
  //     plant: 750,
  //     unit: "cm",
  //   },

  //   seedRate: {
  //     value: null,
  //     unit: "seedlings/acre",
  //   },

  //   sowingInfo:
  //     "Plant healthy nursery seedlings in properly prepared pits during a suitable planting season. Spacing depends on the system and variety.",

  //   fertilizerInfo:
  //     "Apply nutrients based on soil and leaf analysis where available, following coconut-specific local recommendations.",

  //   irrigationInfo:
  //     "Regular moisture is important for productive coconut palms, especially during dry periods. Drip irrigation can improve water-use efficiency where appropriate.",

  //   pestInfo:
  //     "Rhinoceros beetle, red palm weevil and eriophyid mite are important pests.",

  //   diseaseInfo:
  //     "Bud rot, root wilt and other palm diseases may occur depending on region.",

  //   preventionInfo:
  //     "Maintain field sanitation, monitor palms regularly and follow region-specific integrated pest and disease management.",

  //   expectedYield: {
  //     min: null,
  //     max: null,
  //     unit: "nuts/acre/year",
  //   },

  //   harvestInfo:
  //     "Harvest mature nuts at the recommended maturity stage according to intended use.",

  //   isActive: true,
  // },

  // =====================================================
  // 12. Oil Palm
  // =====================================================
  // {
  //   name: "Oil Palm",
  //   localNames: ["ऑयल पाम", "Oil Palm"],
  //   description:
  //     "Oil palm is a perennial commercial oilseed crop grown in suitable tropical regions.",
  //   generalInformation:
  //     "Oil palm is a high-oil-yielding perennial crop requiring warm conditions, adequate water and long-term plantation management. Cultivation is highly region-specific.",
  //   category: "oilseed",

  //   image: {
  //     url: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e",
  //     alt: "Oil palm plantation",
  //     searchTerm: "oil palm crop India",
  //   },

  //   suitableSoils: [
  //     "deep well-drained loam",
  //     "alluvial",
  //     "well-drained red soil",
  //   ],

  //   suitableSeasons: [
  //     "kharif",
  //     "rabi",
  //   ],

  //   suitableRegions: [
  //     "Andhra Pradesh",
  //     "Telangana",
  //     "Kerala",
  //     "Karnataka",
  //     "Tamil Nadu",
  //   ],

  //   temperature: {
  //     min: 22,
  //     max: 32,
  //   },

  //   rainfall: {
  //     min: 150,
  //     max: 250,
  //   },

  //   waterRequirement: "very_high",

  //   climate:
  //     "Hot and humid tropical climate with high and well-distributed water availability is required.",

  //   sowingMonths: [6, 7, 8],

  //   durationDays: {
  //     min: 1095,
  //     max: 1460,
  //   },

  //   spacing: {
  //     row: 900,
  //     plant: 900,
  //     unit: "cm",
  //   },

  //   seedRate: {
  //     value: null,
  //     unit: "seedlings/acre",
  //   },

  //   sowingInfo:
  //     "Plant quality nursery seedlings only in regions where oil palm is locally recommended. Proper spacing and plantation planning are essential.",

  //   fertilizerInfo:
  //     "Oil palm has high nutrient requirements. Apply fertilizers according to soil and leaf analysis and local plantation recommendations.",

  //   irrigationInfo:
  //     "Adequate year-round moisture is essential. Irrigation is generally required in regions with insufficient rainfall.",

  //   pestInfo:
  //     "Rhinoceros beetle, leaf-eating insects and other plantation pests may occur.",

  //   diseaseInfo:
  //     "Basal stem rot and other diseases may occur depending on location and planting material.",

  //   preventionInfo:
  //     "Use healthy planting material, maintain plantation sanitation, monitor palms regularly and follow local integrated management practices.",

  //   expectedYield: {
  //     min: null,
  //     max: null,
  //     unit: "tonnes FFB/acre/year",
  //   },

  //   harvestInfo:
  //     "Harvest ripe fruit bunches at the appropriate maturity stage and transport them promptly for processing.",

  //   isActive: true,
  // },
];

module.exports = oilseeds;