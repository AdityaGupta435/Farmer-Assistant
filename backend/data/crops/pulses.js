const pulses = [
  // =====================================================
  // 1. CHICKPEA
  // =====================================================
  {
    name: "Chickpea",
    localNames: ["चना", "हरभरा", "Gram"],
    description:
      "Chickpea is an important Rabi pulse crop widely grown in India.",
    generalInformation:
      "Chickpea is mainly cultivated during the Rabi season. It is valued for its protein-rich seeds and its ability to contribute nitrogen to the soil through symbiotic nitrogen fixation.",
    category: "pulse",

    suitableSoils: [
      "well-drained loamy",
      "black",
      "alluvial"
    ],

    suitableSeasons: ["rabi"],
    suitableRegions: [
      "Maharashtra",
      "Madhya Pradesh",
      "Rajasthan",
      "Karnataka",
      "Uttar Pradesh"
    ],

    temperature: {
      min: 15,
      max: 30
    },

    rainfall: {
      min: 40,
      max: 60
    },

    waterRequirement: "low",

    climate:
      "Cool and relatively dry climate during crop growth is generally suitable.",

    sowingMonths: [10, 11],

    durationDays: {
      min: 100,
      max: 140
    },

    spacing: {
      row: 30,
      plant: 10,
      unit: "cm"
    },

    seedRate: {
      value: 30,
      unit: "kg/acre"
    },

    sowingInfo:
      "Sow during the recommended Rabi window for the selected variety and local region. Use healthy, quality seed and ensure adequate soil moisture at sowing.",

    fertilizerInfo:
      "Apply nutrients according to soil-test results and local agricultural recommendations. Chickpea generally benefits from appropriate phosphorus and sulfur management.",

    irrigationInfo:
      "Chickpea generally has a low water requirement. Avoid excessive irrigation and waterlogging. Irrigation at critical crop stages may be beneficial where water is available.",

    pestInfo:
      "Common insect problems include gram pod borer and cutworms.",

    diseaseInfo:
      "Important diseases include Fusarium wilt, Ascochyta blight and dry root rot.",

    preventionInfo:
      "Use healthy seed, resistant or recommended varieties, crop rotation and field sanitation. Avoid continuous chickpea cultivation in the same field.",

    expectedYield: {
      min: 5,
      max: 12,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest when most pods mature and the plants turn yellow to brown. Dry the harvested crop properly before storage.",

    image: {
      url: "",
      alt: "Chickpea crop growing in an agricultural field",
      searchTerm: "chickpea gram chana crop India"
    },

    isActive: true
  },

  // =====================================================
  // 2. PIGEON PEA
  // =====================================================
  {
    name: "Pigeon Pea",
    localNames: ["तूर", "अरहर", "Tur", "Arhar"],
    description:
      "Pigeon pea is an important long-duration pulse crop commonly grown in Kharif season.",
    generalInformation:
      "Pigeon pea is an important food legume in India. It is commonly grown under rainfed conditions and is useful in cropping systems because of its nitrogen-fixing ability.",
    category: "pulse",

    suitableSoils: [
      "well-drained black",
      "loamy",
      "red loamy"
    ],

    suitableSeasons: ["kharif"],
    suitableRegions: [
      "Maharashtra",
      "Karnataka",
      "Madhya Pradesh",
      "Telangana",
      "Uttar Pradesh"
    ],

    temperature: {
      min: 20,
      max: 35
    },

    rainfall: {
      min: 60,
      max: 100
    },

    waterRequirement: "medium",

    climate:
      "Warm climate with adequate moisture during establishment and crop growth is suitable.",

    sowingMonths: [6, 7],

    durationDays: {
      min: 150,
      max: 240
    },

    spacing: {
      row: 90,
      plant: 20,
      unit: "cm"
    },

    seedRate: {
      value: 8,
      unit: "kg/acre"
    },

    sowingInfo:
      "Sow with the onset of suitable monsoon conditions. Use locally recommended varieties and maintain proper plant population.",

    fertilizerInfo:
      "Apply nutrients based on soil testing and local recommendations. Rhizobium inoculation may be useful where recommended.",

    irrigationInfo:
      "Pigeon pea is relatively drought tolerant but moisture stress during critical stages can reduce yield. Avoid prolonged waterlogging.",

    pestInfo:
      "Pod borer, plume moth and pod fly can affect pigeon pea.",

    diseaseInfo:
      "Important diseases include Fusarium wilt and sterility mosaic disease.",

    preventionInfo:
      "Use recommended resistant varieties, healthy seed, crop rotation and regular field monitoring. Remove severely affected plants where appropriate.",

    expectedYield: {
      min: 5,
      max: 12,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest when pods are mature and sufficiently dry. Dry the harvested produce properly before threshing and storage.",

    image: {
      url: "",
      alt: "Pigeon pea tur arhar crop growing in a farm field",
      searchTerm: "pigeon pea tur arhar crop India"
    },

    isActive: true
  },

  // =====================================================
  // 3. GREEN GRAM
  // =====================================================
  {
    name: "Green Gram",
    localNames: ["मूंग", "मुग", "Moong"],
    description:
      "Green gram is a short-duration pulse crop grown in Kharif and also in suitable Rabi or summer conditions.",
    generalInformation:
      "Green gram is a protein-rich pulse crop with a short growing period. It is commonly used in crop rotations and can be grown under irrigated as well as suitable rainfed conditions.",
    category: "pulse",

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
      "Maharashtra",
      "Rajasthan",
      "Karnataka",
      "Madhya Pradesh",
      "Andhra Pradesh"
    ],

    temperature: {
      min: 25,
      max: 35
    },

    rainfall: {
      min: 50,
      max: 75
    },

    waterRequirement: "low",

    climate:
      "Warm climate with good drainage is suitable. Excess moisture and waterlogging should be avoided.",

    sowingMonths: [6, 7, 2, 3],

    durationDays: {
      min: 60,
      max: 90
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
      "Use good-quality seed and sow during the locally recommended season. Maintain proper spacing and adequate soil moisture.",

    fertilizerInfo:
      "Use soil-test-based nutrient management. Phosphorus and sulfur may be important depending on soil conditions.",

    irrigationInfo:
      "Provide irrigation when required during moisture-sensitive stages. Avoid standing water.",

    pestInfo:
      "Common pests include whitefly, thrips, aphids and pod borers.",

    diseaseInfo:
      "Yellow mosaic disease and powdery mildew may occur in susceptible conditions.",

    preventionInfo:
      "Use recommended varieties, healthy seed, field sanitation and regular pest monitoring. Manage insect vectors according to local agricultural recommendations.",

    expectedYield: {
      min: 3,
      max: 7,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest pods in stages as they mature. Dry the produce adequately before threshing and storage.",

    image: {
      url: "",
      alt: "Green gram moong crop growing in an agricultural field",
      searchTerm: "green gram moong crop India"
    },

    isActive: true
  },

  // =====================================================
  // 4. BLACK GRAM
  // =====================================================
  {
    name: "Black Gram",
    localNames: ["उड़द", "उडीद", "Urad"],
    description:
      "Black gram is a short-duration pulse crop grown mainly during warm seasons.",
    generalInformation:
      "Black gram is an important pulse crop used for dal and several traditional food products. It can be included in crop rotations and contributes nitrogen through biological fixation.",
    category: "pulse",

    suitableSoils: [
      "loam",
      "sandy loam",
      "well-drained black soil"
    ],

    suitableSeasons: [
      "kharif",
      "rabi",
      "summer"
    ],

    suitableRegions: [
      "Maharashtra",
      "Karnataka",
      "Andhra Pradesh",
      "Tamil Nadu",
      "Madhya Pradesh"
    ],

    temperature: {
      min: 25,
      max: 35
    },

    rainfall: {
      min: 50,
      max: 75
    },

    waterRequirement: "low",

    climate:
      "Warm and moderately humid conditions are generally suitable with good drainage.",

    sowingMonths: [6, 7, 2, 3],

    durationDays: {
      min: 65,
      max: 100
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
      "Sow healthy seed during the locally recommended sowing period. Maintain uniform plant population and avoid poorly drained fields.",

    fertilizerInfo:
      "Follow soil-test-based nutrient management. Apply phosphorus and other nutrients according to local recommendations.",

    irrigationInfo:
      "Provide irrigation when soil moisture becomes limiting. Avoid excess irrigation and waterlogging.",

    pestInfo:
      "Whiteflies, thrips, aphids and pod borers can cause damage.",

    diseaseInfo:
      "Yellow mosaic disease and powdery mildew are important problems in susceptible conditions.",

    preventionInfo:
      "Use recommended varieties and healthy seed, monitor vector populations and maintain field sanitation.",

    expectedYield: {
      min: 3,
      max: 7,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest mature pods before excessive shattering. Dry the harvested produce properly before storage.",

    image: {
      url: "",
      alt: "Black gram urad crop growing in an agricultural field",
      searchTerm: "black gram urad crop India"
    },

    isActive: true
  },

  // =====================================================
  // 5. LENTIL
  // =====================================================
  {
    name: "Lentil",
    localNames: ["मसूर", "Masoor"],
    description:
      "Lentil is an important cool-season Rabi pulse crop.",
    generalInformation:
      "Lentil is mainly grown during the Rabi season. It is valued as a protein-rich pulse and performs well under relatively cool and dry conditions.",
    category: "pulse",

    suitableSoils: [
      "well-drained loamy",
      "alluvial",
      "sandy loam"
    ],

    suitableSeasons: ["rabi"],

    suitableRegions: [
      "Madhya Pradesh",
      "Uttar Pradesh",
      "Bihar",
      "West Bengal",
      "Maharashtra"
    ],

    temperature: {
      min: 18,
      max: 30
    },

    rainfall: {
      min: 35,
      max: 50
    },

    waterRequirement: "low",

    climate:
      "Cool and relatively dry weather is suitable for lentil growth.",

    sowingMonths: [10, 11],

    durationDays: {
      min: 100,
      max: 140
    },

    spacing: {
      row: 20,
      plant: 5,
      unit: "cm"
    },

    seedRate: {
      value: 20,
      unit: "kg/acre"
    },

    sowingInfo:
      "Sow during the recommended Rabi period using healthy seed and proper seed treatment where locally advised.",

    fertilizerInfo:
      "Use soil-test-based fertilizer application. Phosphorus and sulfur management should follow local recommendations.",

    irrigationInfo:
      "Lentil generally needs limited irrigation. Avoid waterlogging and provide irrigation only when required by soil moisture conditions.",

    pestInfo:
      "Pod borer, aphids and other sucking pests may occur.",

    diseaseInfo:
      "Rust, wilt and blight can occur under suitable disease conditions.",

    preventionInfo:
      "Use healthy seed, resistant or recommended varieties, crop rotation and proper field sanitation.",

    expectedYield: {
      min: 3,
      max: 7,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest when plants turn yellow-brown and pods become mature. Dry the crop before threshing and storage.",

    image: {
      url: "",
      alt: "Lentil masoor crop growing in an agricultural field",
      searchTerm: "lentil masoor crop India"
    },

    isActive: true
  },

  // =====================================================
  // 6. FIELD PEA
  // =====================================================
  {
    name: "Field Pea",
    localNames: ["मटर", "वाटाणा", "Pea"],
    description:
      "Field pea is a cool-season pulse crop cultivated mainly during Rabi.",
    generalInformation:
      "Field pea is grown for dry seeds and is also used as a food and feed crop. It prefers cool conditions during crop development.",
    category: "pulse",

    suitableSoils: [
      "loam",
      "sandy loam",
      "well-drained clay loam"
    ],

    suitableSeasons: ["rabi"],

    suitableRegions: [
      "Uttar Pradesh",
      "Madhya Pradesh",
      "Punjab",
      "Haryana",
      "Bihar"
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
      "Cool weather with moderate moisture is suitable.",

    sowingMonths: [10, 11],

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
      value: 30,
      unit: "kg/acre"
    },

    sowingInfo:
      "Sow healthy seed during the recommended Rabi period and maintain proper plant spacing.",

    fertilizerInfo:
      "Apply fertilizers according to soil-test results and locally recommended nutrient practices.",

    irrigationInfo:
      "Maintain adequate moisture during critical growth stages while avoiding waterlogging.",

    pestInfo:
      "Aphids, pod borers and other insect pests may affect the crop.",

    diseaseInfo:
      "Powdery mildew, rust and wilt may occur depending on conditions.",

    preventionInfo:
      "Use healthy seed, recommended varieties, crop rotation and field sanitation. Monitor the crop regularly.",

    expectedYield: {
      min: 5,
      max: 10,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest when the pods and plants have reached suitable maturity and dry the produce properly.",

    image: {
      url: "",
      alt: "Field pea crop growing in an agricultural field",
      searchTerm: "field pea matar crop India"
    },

    isActive: true
  },

  // =====================================================
  // 7. COWPEA
  // =====================================================
  {
    name: "Cowpea",
    localNames: ["लोबिया", "चवळी", "Lobia"],
    description:
      "Cowpea is a warm-season pulse and fodder crop suitable for several Indian farming systems.",
    generalInformation:
      "Cowpea is cultivated for grain, green pods and fodder. It is relatively tolerant of dry conditions and can be useful in mixed and rotational cropping systems.",
    category: "pulse",

    suitableSoils: [
      "sandy loam",
      "loam",
      "well-drained black soil"
    ],

    suitableSeasons: [
      "kharif",
      "summer"
    ],

    suitableRegions: [
      "Maharashtra",
      "Karnataka",
      "Rajasthan",
      "Tamil Nadu",
      "Andhra Pradesh"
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
      "Warm climate with good drainage is generally suitable.",

    sowingMonths: [6, 7, 2, 3],

    durationDays: {
      min: 60,
      max: 100
    },

    spacing: {
      row: 45,
      plant: 15,
      unit: "cm"
    },

    seedRate: {
      value: 12,
      unit: "kg/acre"
    },

    sowingInfo:
      "Sow healthy seed when suitable soil moisture and temperature are available. Maintain adequate spacing.",

    fertilizerInfo:
      "Use soil-test-based fertilizer recommendations. Avoid excessive nitrogen where biological nitrogen fixation is effective.",

    irrigationInfo:
      "Cowpea can tolerate moderate moisture stress but performs better when critical moisture requirements are met.",

    pestInfo:
      "Aphids, pod borers, thrips and other insects may affect cowpea.",

    diseaseInfo:
      "Viral diseases, powdery mildew and fungal diseases may occur.",

    preventionInfo:
      "Use healthy seed, resistant varieties where available, crop rotation and regular field monitoring.",

    expectedYield: {
      min: 4,
      max: 9,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest grain pods after maturity. For vegetable cowpea, harvest tender pods at the recommended stage.",

    image: {
      url: "",
      alt: "Cowpea lobia crop growing in an agricultural field",
      searchTerm: "cowpea lobia crop India"
    },

    isActive: true
  },

  // =====================================================
  // 8. MOTH BEAN
  // =====================================================
  {
    name: "Moth Bean",
    localNames: ["मोठ", "मटकी", "Matki"],
    description:
      "Moth bean is a drought-tolerant pulse crop mainly grown in dry and semi-arid regions.",
    generalInformation:
      "Moth bean is particularly suited to arid and semi-arid farming systems. It is valued for its drought tolerance and use as a pulse and fodder crop.",
    category: "pulse",

    suitableSoils: [
      "sandy",
      "sandy loam",
      "well-drained soils"
    ],

    suitableSeasons: ["kharif"],

    suitableRegions: [
      "Rajasthan",
      "Maharashtra",
      "Gujarat",
      "Haryana"
    ],

    temperature: {
      min: 25,
      max: 35
    },

    rainfall: {
      min: 20,
      max: 50
    },

    waterRequirement: "very_low",

    climate:
      "Hot and dry climate with limited rainfall is suitable.",

    sowingMonths: [6, 7],

    durationDays: {
      min: 70,
      max: 100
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
      "Sow with suitable monsoon moisture in dryland areas. Avoid excessive moisture and poorly drained fields.",

    fertilizerInfo:
      "Follow soil-test-based nutrient management and locally recommended pulse production practices.",

    irrigationInfo:
      "Moth bean is highly drought tolerant and usually grown under rainfed conditions. Irrigation may be used only where necessary.",

    pestInfo:
      "Sucking pests and pod-feeding insects may occur.",

    diseaseInfo:
      "Yellow mosaic and other fungal or viral diseases may occur under favorable conditions.",

    preventionInfo:
      "Use healthy seed, suitable varieties, crop rotation and regular monitoring of pests and diseases.",

    expectedYield: {
      min: 2,
      max: 5,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest when pods mature and dry. Dry the crop properly before threshing and storage.",

    image: {
      url: "",
      alt: "Moth bean matki crop growing in a dryland field",
      searchTerm: "moth bean matki crop India"
    },

    isActive: true
  },

  // =====================================================
  // 9. HORSE GRAM
  // =====================================================
  {
    name: "Horse Gram",
    localNames: ["कुलथी", "हुलगा", "Kulith"],
    description:
      "Horse gram is a hardy pulse crop suited to dryland and rainfed farming conditions.",
    generalInformation:
      "Horse gram is a hardy legume used as food and fodder. It is well adapted to low-input and moisture-limited farming systems.",
    category: "pulse",

    suitableSoils: [
      "red loamy",
      "sandy loam",
      "well-drained black soil"
    ],

    suitableSeasons: [
      "kharif",
      "rabi"
    ],

    suitableRegions: [
      "Karnataka",
      "Maharashtra",
      "Tamil Nadu",
      "Andhra Pradesh",
      "Odisha"
    ],

    temperature: {
      min: 20,
      max: 35
    },

    rainfall: {
      min: 30,
      max: 60
    },

    waterRequirement: "very_low",

    climate:
      "Warm and relatively dry conditions are suitable.",

    sowingMonths: [6, 7, 9, 10],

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
      value: 10,
      unit: "kg/acre"
    },

    sowingInfo:
      "Use healthy seed and sow when adequate soil moisture is available. It is suitable for low-input dryland systems.",

    fertilizerInfo:
      "Use soil-test-based nutrient management and locally recommended pulse practices.",

    irrigationInfo:
      "Usually grown under rainfed conditions. Irrigation is generally limited and excessive moisture should be avoided.",

    pestInfo:
      "Pod borers and sucking pests may occur.",

    diseaseInfo:
      "Fungal diseases and leaf spots may occur under favorable conditions.",

    preventionInfo:
      "Use healthy seed, crop rotation, field sanitation and regular monitoring.",

    expectedYield: {
      min: 2,
      max: 6,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest after pods mature and dry. Dry the produce properly before threshing and storage.",

    image: {
      url: "",
      alt: "Horse gram kulith crop growing in an agricultural field",
      searchTerm: "horse gram kulith crop India"
    },

    isActive: true
  },

  // =====================================================
  // 10. ADZUKI BEAN
  // =====================================================
  {
    name: "Adzuki Bean",
    localNames: ["अडुकी बीन्स", "Adzuki"],
    description:
      "Adzuki bean is a small-seeded pulse cultivated on a limited scale in India.",
    generalInformation:
      "Adzuki bean is a legume crop with relatively limited cultivation compared with major Indian pulses. It can be included in diversified pulse production systems where locally suitable.",
    category: "pulse",

    suitableSoils: [
      "well-drained loam",
      "sandy loam"
    ],

    suitableSeasons: [
      "kharif",
      "summer"
    ],

    suitableRegions: [
      "Himachal Pradesh",
      "Uttarakhand",
      "North Eastern India"
    ],

    temperature: {
      min: 18,
      max: 30
    },

    rainfall: {
      min: 50,
      max: 75
    },

    waterRequirement: "medium",

    climate:
      "Moderately warm conditions with good drainage are generally suitable.",

    sowingMonths: [5, 6, 7],

    durationDays: {
      min: 80,
      max: 120
    },

    spacing: {
      row: 30,
      plant: 10,
      unit: "cm"
    },

    seedRate: {
      value: null,
      unit: "kg/acre"
    },

    sowingInfo:
      "Use locally tested varieties and cultivation practices because cultivation is limited in India.",

    fertilizerInfo:
      "Use soil-test-based nutrient management and local agricultural recommendations.",

    irrigationInfo:
      "Maintain adequate soil moisture during establishment and flowering while avoiding waterlogging.",

    pestInfo:
      "Common legume insect pests may occur depending on local conditions.",

    diseaseInfo:
      "Root and foliar fungal diseases may occur in poorly drained or humid conditions.",

    preventionInfo:
      "Use healthy seed, proper drainage, crop rotation and regular crop monitoring.",

    expectedYield: {
      min: null,
      max: null,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest when pods mature and dry. Proper drying is important before storage.",

    image: {
      url: "",
      alt: "Adzuki bean crop growing in an agricultural field",
      searchTerm: "adzuki bean crop India"
    },

    isActive: true
  },

  // =====================================================
  // 11. RICE BEAN
  // =====================================================
  {
    name: "Rice Bean",
    localNames: ["राइस बीन", "Rice Bean"],
    description:
      "Rice bean is a lesser-known pulse crop grown mainly in selected regions of India.",
    generalInformation:
      "Rice bean is a versatile legume used as food and fodder. It is mainly grown in localized farming systems and has potential for diversification.",
    category: "pulse",

    suitableSoils: [
      "loam",
      "sandy loam",
      "well-drained soils"
    ],

    suitableSeasons: ["kharif"],

    suitableRegions: [
      "North Eastern India",
      "Odisha",
      "West Bengal",
      "Himachal Pradesh"
    ],

    temperature: {
      min: 20,
      max: 32
    },

    rainfall: {
      min: 60,
      max: 100
    },

    waterRequirement: "medium",

    climate:
      "Warm and humid conditions with adequate drainage are generally suitable.",

    sowingMonths: [6, 7],

    durationDays: {
      min: 100,
      max: 150
    },

    spacing: {
      row: 45,
      plant: 15,
      unit: "cm"
    },

    seedRate: {
      value: null,
      unit: "kg/acre"
    },

    sowingInfo:
      "Use locally recommended planting material and cultivation practices because production is region-specific.",

    fertilizerInfo:
      "Follow soil-test-based nutrient management and local recommendations.",

    irrigationInfo:
      "Maintain adequate moisture during establishment and flowering. Avoid prolonged waterlogging.",

    pestInfo:
      "General pulse pests such as pod borers and sucking insects may occur.",

    diseaseInfo:
      "Leaf spots and other fungal diseases may develop under humid conditions.",

    preventionInfo:
      "Use healthy seed, good drainage, crop rotation and regular monitoring.",

    expectedYield: {
      min: null,
      max: null,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest mature pods and dry the seed properly before storage.",

    image: {
      url: "",
      alt: "Rice bean crop growing in an agricultural field",
      searchTerm: "rice bean crop India"
    },

    isActive: true
  },

  // =====================================================
  // 12. LIMA BEAN
  // =====================================================
  {
    name: "Lima Bean",
    localNames: ["लिमा बीन", "सेम"],
    description:
      "Lima bean is a legume grown mainly for its edible seeds and pods.",
    generalInformation:
      "Lima bean is cultivated in selected regions for vegetable and dry-seed production. It requires suitable temperature and well-drained soil.",
    category: "pulse",

    suitableSoils: [
      "loam",
      "sandy loam",
      "well-drained clay loam"
    ],

    suitableSeasons: [
      "kharif",
      "rabi"
    ],

    suitableRegions: [
      "Maharashtra",
      "Karnataka",
      "Tamil Nadu",
      "Andhra Pradesh"
    ],

    temperature: {
      min: 18,
      max: 30
    },

    rainfall: {
      min: 50,
      max: 75
    },

    waterRequirement: "medium",

    climate:
      "Moderately warm conditions with adequate moisture and good drainage are suitable.",

    sowingMonths: [6, 7, 9, 10],

    durationDays: {
      min: 90,
      max: 150
    },

    spacing: {
      row: 45,
      plant: 20,
      unit: "cm"
    },

    seedRate: {
      value: null,
      unit: "kg/acre"
    },

    sowingInfo:
      "Use locally suitable varieties and provide adequate support where climbing types are cultivated.",

    fertilizerInfo:
      "Apply nutrients according to soil-test results and locally recommended practices.",

    irrigationInfo:
      "Maintain uniform soil moisture, particularly during flowering and pod development. Avoid waterlogging.",

    pestInfo:
      "Aphids, bean flies, pod borers and other common legume pests may occur.",

    diseaseInfo:
      "Fungal leaf diseases and root diseases may occur under humid or poorly drained conditions.",

    preventionInfo:
      "Use healthy seed, good drainage, crop rotation and regular pest and disease monitoring.",

    expectedYield: {
      min: null,
      max: null,
      unit: "quintal/acre"
    },

    harvestInfo:
      "For vegetable use, harvest tender pods at the appropriate stage. For dry seed, harvest after pods mature.",

    image: {
      url: "",
      alt: "Lima bean crop growing in an agricultural field",
      searchTerm: "lima bean crop India"
    },

    isActive: true
  },

  // =====================================================
  // 13. BROAD BEAN
  // =====================================================
  {
    name: "Broad Bean",
    localNames: ["बकला", "बाकला", "Fava Bean"],
    description:
      "Broad bean is a cool-season legume cultivated in selected Indian regions.",
    generalInformation:
      "Broad bean is grown for green pods and mature seeds. It prefers cool conditions and can contribute to diversified pulse production.",
    category: "pulse",

    suitableSoils: [
      "well-drained loam",
      "clay loam",
      "alluvial"
    ],

    suitableSeasons: ["rabi"],

    suitableRegions: [
      "Himachal Pradesh",
      "Uttarakhand",
      "Jammu and Kashmir",
      "Bihar",
      "Uttar Pradesh"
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
      "Cool climate and adequate soil moisture are suitable.",

    sowingMonths: [10, 11],

    durationDays: {
      min: 100,
      max: 160
    },

    spacing: {
      row: 45,
      plant: 20,
      unit: "cm"
    },

    seedRate: {
      value: null,
      unit: "kg/acre"
    },

    sowingInfo:
      "Sow during the locally recommended cool-season planting window using healthy seed.",

    fertilizerInfo:
      "Use soil-test-based nutrient management and locally recommended practices.",

    irrigationInfo:
      "Maintain adequate moisture during flowering and pod development. Avoid excess moisture.",

    pestInfo:
      "Aphids and pod-feeding insects may occur.",

    diseaseInfo:
      "Rust, chocolate spot and other fungal diseases can occur under favorable conditions.",

    preventionInfo:
      "Use healthy seed, crop rotation, good airflow and regular monitoring.",

    expectedYield: {
      min: null,
      max: null,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest green pods when tender for vegetable use or allow pods to mature for dry seed production.",

    image: {
      url: "",
      alt: "Broad bean fava bean crop growing in a field",
      searchTerm: "broad bean fava bean crop India"
    },

    isActive: true
  },

  // =====================================================
  // 14. VELVET BEAN
  // =====================================================
  {
    name: "Velvet Bean",
    localNames: ["कौंच", "कपिकच्छु", "Mucuna"],
    description:
      "Velvet bean is a leguminous crop used mainly for seed, fodder and soil-improvement purposes.",
    generalInformation:
      "Velvet bean is a vigorous legume that can be used as a cover crop, green manure and fodder crop in suitable systems.",
    category: "pulse",

    suitableSoils: [
      "loam",
      "sandy loam",
      "well-drained soils"
    ],

    suitableSeasons: ["kharif"],

    suitableRegions: [
      "Maharashtra",
      "Karnataka",
      "Odisha",
      "Andhra Pradesh"
    ],

    temperature: {
      min: 20,
      max: 35
    },

    rainfall: {
      min: 60,
      max: 100
    },

    waterRequirement: "medium",

    climate:
      "Warm climate with adequate moisture and good drainage is suitable.",

    sowingMonths: [6, 7],

    durationDays: {
      min: 120,
      max: 180
    },

    spacing: {
      row: 60,
      plant: 30,
      unit: "cm"
    },

    seedRate: {
      value: null,
      unit: "kg/acre"
    },

    sowingInfo:
      "Grow only with locally appropriate varieties and management recommendations. Provide adequate space for vigorous growth.",

    fertilizerInfo:
      "Follow soil-test-based nutrient management. Legume-specific inoculation may be useful where recommended.",

    irrigationInfo:
      "Maintain adequate moisture during establishment and major growth stages while avoiding waterlogging.",

    pestInfo:
      "General legume insect pests may occur.",

    diseaseInfo:
      "Root and foliar fungal diseases can occur under favorable conditions.",

    preventionInfo:
      "Use healthy seed, proper drainage, crop rotation and field monitoring.",

    expectedYield: {
      min: null,
      max: null,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest mature pods according to the intended use. Handle seeds carefully and follow local safety recommendations for processing.",

    image: {
      url: "",
      alt: "Velvet bean mucuna crop growing in an agricultural field",
      searchTerm: "velvet bean mucuna crop India"
    },

    isActive: true
  },

  // =====================================================
  // 15. CLUSTER BEAN
  // =====================================================
  {
    name: "Cluster Bean",
    localNames: ["ग्वार", "गवार", "Guar"],
    description:
      "Cluster bean is a drought-tolerant legume cultivated for vegetables, seed and industrial guar gum.",
    generalInformation:
      "Cluster bean is an important arid and semi-arid crop. It is used as a vegetable, pulse/fodder crop and source of guar gum.",
    category: "pulse",

    suitableSoils: [
      "sandy",
      "sandy loam",
      "well-drained soils"
    ],

    suitableSeasons: ["kharif"],

    suitableRegions: [
      "Rajasthan",
      "Gujarat",
      "Haryana",
      "Maharashtra",
      "Punjab"
    ],

    temperature: {
      min: 25,
      max: 40
    },

    rainfall: {
      min: 30,
      max: 60
    },

    waterRequirement: "very_low",

    climate:
      "Hot and dry climate with limited rainfall is well suited to cluster bean.",

    sowingMonths: [6, 7],

    durationDays: {
      min: 90,
      max: 150
    },

    spacing: {
      row: 45,
      plant: 15,
      unit: "cm"
    },

    seedRate: {
      value: 8,
      unit: "kg/acre"
    },

    sowingInfo:
      "Sow with suitable monsoon moisture. Avoid heavy soils with poor drainage.",

    fertilizerInfo:
      "Use soil-test-based nutrient management and locally recommended practices.",

    irrigationInfo:
      "Cluster bean is drought tolerant. Supplemental irrigation may be useful during prolonged dry periods.",

    pestInfo:
      "Jassids, aphids, pod borers and other insect pests may occur.",

    diseaseInfo:
      "Root rot, powdery mildew and other diseases may occur depending on conditions.",

    preventionInfo:
      "Use healthy seed, crop rotation, field sanitation and regular pest monitoring.",

    expectedYield: {
      min: 3,
      max: 8,
      unit: "quintal/acre"
    },

    harvestInfo:
      "For vegetable use, harvest tender pods regularly. For seed production, allow pods to mature before harvesting.",

    image: {
      url: "",
      alt: "Cluster bean guar crop growing in a dryland agricultural field",
      searchTerm: "cluster bean guar crop India"
    },

    isActive: true
  },

  // =====================================================
  // 16. RICE PEA
  // =====================================================
  {
    name: "Rice Pea",
    localNames: ["Rice Pea"],
    description:
      "Rice pea is a lesser-known pulse crop grown in localized farming systems.",
    generalInformation:
      "Rice pea is a minor legume cultivated in selected areas. It can contribute to crop diversification and local pulse production.",
    category: "pulse",

    suitableSoils: [
      "loam",
      "sandy loam",
      "well-drained soils"
    ],

    suitableSeasons: [
      "kharif",
      "rabi"
    ],

    suitableRegions: [
      "North Eastern India",
      "Eastern India"
    ],

    temperature: {
      min: 15,
      max: 30
    },

    rainfall: {
      min: 50,
      max: 80
    },

    waterRequirement: "medium",

    climate:
      "Moderate temperature with adequate soil moisture and good drainage is suitable.",

    sowingMonths: [6, 7, 10, 11],

    durationDays: {
      min: 100,
      max: 150
    },

    spacing: {
      row: 30,
      plant: 10,
      unit: "cm"
    },

    seedRate: {
      value: null,
      unit: "kg/acre"
    },

    sowingInfo:
      "Cultivation is region-specific; use locally recommended seed and sowing practices.",

    fertilizerInfo:
      "Apply nutrients according to soil-test results and local agricultural recommendations.",

    irrigationInfo:
      "Maintain adequate moisture during establishment and flowering while avoiding waterlogging.",

    pestInfo:
      "Common pulse insect pests may occur.",

    diseaseInfo:
      "Fungal leaf and root diseases may occur under favorable conditions.",

    preventionInfo:
      "Use healthy seed, proper drainage, crop rotation and regular crop monitoring.",

    expectedYield: {
      min: null,
      max: null,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest mature pods and dry the seed thoroughly before storage.",

    image: {
      url: "",
      alt: "Rice pea crop growing in an agricultural field",
      searchTerm: "rice pea crop India"
    },

    isActive: true
  },

  // =====================================================
  // 17. HYACINTH BEAN
  // =====================================================
  {
    name: "Hyacinth Bean",
    localNames: ["सेम", "पावटा", "Field Bean"],
    description:
      "Hyacinth bean is a legume grown for edible pods, seeds and fodder.",
    generalInformation:
      "Hyacinth bean is cultivated in several Indian regions as a vegetable, pulse and fodder crop. Different local types vary in growth habit and duration.",
    category: "pulse",

    suitableSoils: [
      "loam",
      "sandy loam",
      "well-drained black soil"
    ],

    suitableSeasons: [
      "kharif",
      "rabi"
    ],

    suitableRegions: [
      "Maharashtra",
      "Karnataka",
      "Tamil Nadu",
      "Andhra Pradesh"
    ],

    temperature: {
      min: 18,
      max: 32
    },

    rainfall: {
      min: 50,
      max: 80
    },

    waterRequirement: "medium",

    climate:
      "Warm and moderately humid conditions with good drainage are generally suitable.",

    sowingMonths: [6, 7, 9, 10],

    durationDays: {
      min: 90,
      max: 180
    },

    spacing: {
      row: 60,
      plant: 30,
      unit: "cm"
    },

    seedRate: {
      value: null,
      unit: "kg/acre"
    },

    sowingInfo:
      "Use locally adapted varieties and provide support for climbing types where required.",

    fertilizerInfo:
      "Use soil-test-based nutrient management and local recommendations.",

    irrigationInfo:
      "Maintain adequate moisture during flowering and pod formation while avoiding waterlogging.",

    pestInfo:
      "Aphids, pod borers and other legume pests may occur.",

    diseaseInfo:
      "Leaf spots, root diseases and other fungal problems may occur.",

    preventionInfo:
      "Use healthy seed, proper drainage, crop rotation and regular monitoring.",

    expectedYield: {
      min: null,
      max: null,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest tender pods regularly for vegetable use. For dry seed, harvest after full pod maturity.",

    image: {
      url: "",
      alt: "Hyacinth bean field bean crop growing in an agricultural field",
      searchTerm: "hyacinth bean field bean sem crop India"
    },

    isActive: true
  },

  // =====================================================
  // 18. BLACK-EYED PEA
  // =====================================================
  {
    name: "Black-eyed Pea",
    localNames: ["लोबिया", "Black-eyed Bean"],
    description:
      "Black-eyed pea is a cowpea type cultivated for edible dry seeds and green pods.",
    generalInformation:
      "Black-eyed pea belongs to the cowpea group and is valued for its protein-rich seed. It is suitable for warm climates and can fit into diversified cropping systems.",
    category: "pulse",

    suitableSoils: [
      "sandy loam",
      "loam",
      "well-drained soils"
    ],

    suitableSeasons: [
      "kharif",
      "summer"
    ],

    suitableRegions: [
      "Maharashtra",
      "Karnataka",
      "Tamil Nadu",
      "Andhra Pradesh",
      "Rajasthan"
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
      "Warm conditions and good drainage are suitable.",

    sowingMonths: [6, 7, 2, 3],

    durationDays: {
      min: 60,
      max: 100
    },

    spacing: {
      row: 45,
      plant: 15,
      unit: "cm"
    },

    seedRate: {
      value: 12,
      unit: "kg/acre"
    },

    sowingInfo:
      "Sow healthy seed under suitable warm-season conditions and maintain proper plant spacing.",

    fertilizerInfo:
      "Follow soil-test-based nutrient management and locally recommended pulse production practices.",

    irrigationInfo:
      "Provide moisture when required during critical growth stages. Avoid excessive irrigation.",

    pestInfo:
      "Aphids, thrips and pod borers may occur.",

    diseaseInfo:
      "Viral and fungal diseases may occur depending on environmental conditions.",

    preventionInfo:
      "Use healthy seed, suitable varieties, crop rotation and regular pest monitoring.",

    expectedYield: {
      min: 4,
      max: 9,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest mature dry pods for seed production or tender pods for vegetable use.",

    image: {
      url: "",
      alt: "Black-eyed pea crop growing in an agricultural field",
      searchTerm: "black eyed pea cowpea crop India"
    },

    isActive: true
  },

  // =====================================================
  // 19. GRASS PEA
  // =====================================================
  {
    name: "Grass Pea",
    localNames: ["खेसारी", "लाख", "Khesari"],
    description:
      "Grass pea is a hardy pulse crop known for its tolerance to drought and adverse conditions.",
    generalInformation:
      "Grass pea is a hardy legume cultivated in some parts of India, particularly under moisture-limited conditions. Cultivation and food-use recommendations should follow local agricultural guidance.",
    category: "pulse",

    suitableSoils: [
      "clay loam",
      "loam",
      "alluvial"
    ],

    suitableSeasons: ["rabi"],

    suitableRegions: [
      "Bihar",
      "West Bengal",
      "Chhattisgarh",
      "Odisha",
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

    waterRequirement: "very_low",

    climate:
      "Cool to moderate conditions with relatively low moisture requirements are suitable.",

    sowingMonths: [10, 11],

    durationDays: {
      min: 100,
      max: 150
    },

    spacing: {
      row: 30,
      plant: 10,
      unit: "cm"
    },

    seedRate: {
      value: null,
      unit: "kg/acre"
    },

    sowingInfo:
      "Use locally recommended varieties and management practices. Follow regional food-safety guidance regarding grain consumption.",

    fertilizerInfo:
      "Use soil-test-based nutrient management and local recommendations.",

    irrigationInfo:
      "Generally requires limited irrigation. Avoid excessive moisture and waterlogging.",

    pestInfo:
      "Common pulse insect pests may occur.",

    diseaseInfo:
      "Root and foliar diseases may develop depending on conditions.",

    preventionInfo:
      "Use healthy seed, crop rotation, field sanitation and regular monitoring.",

    expectedYield: {
      min: null,
      max: null,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest when pods are mature and dry. Follow local recommendations for safe processing and consumption.",

    image: {
      url: "",
      alt: "Grass pea khesari crop growing in an agricultural field",
      searchTerm: "grass pea khesari crop India"
    },

    isActive: true
  },

  // =====================================================
  // 20. WINGED BEAN
  // =====================================================
  {
    name: "Winged Bean",
    localNames: ["विंग्ड बीन", "Goa Bean"],
    description:
      "Winged bean is a multipurpose tropical legume grown on a limited scale.",
    generalInformation:
      "Winged bean is a multipurpose legume whose pods, seeds and other plant parts have food or agricultural uses. It is mainly suited to warm, humid conditions.",
    category: "pulse",

    suitableSoils: [
      "loam",
      "sandy loam",
      "well-drained soils"
    ],

    suitableSeasons: ["kharif"],

    suitableRegions: [
      "Kerala",
      "Tamil Nadu",
      "Karnataka",
      "North Eastern India"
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
      "Warm and humid tropical conditions with adequate moisture are suitable.",

    sowingMonths: [6, 7],

    durationDays: {
      min: 120,
      max: 180
    },

    spacing: {
      row: 60,
      plant: 30,
      unit: "cm"
    },

    seedRate: {
      value: null,
      unit: "kg/acre"
    },

    sowingInfo:
      "Use locally adapted planting material and provide suitable support for climbing growth.",

    fertilizerInfo:
      "Apply nutrients according to soil-test results and local recommendations.",

    irrigationInfo:
      "Maintain adequate moisture throughout crop establishment and development. Avoid prolonged waterlogging.",

    pestInfo:
      "Common bean and legume pests may occur.",

    diseaseInfo:
      "Fungal leaf and root diseases may develop in humid conditions.",

    preventionInfo:
      "Use healthy seed, proper drainage, crop rotation and regular crop monitoring.",

    expectedYield: {
      min: null,
      max: null,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest tender pods at the appropriate stage for vegetable use or allow pods to mature for seed production.",

    image: {
      url: "",
      alt: "Winged bean crop growing in a tropical agricultural field",
      searchTerm: "winged bean crop India"
    },

    isActive: true
  }
];

module.exports = pulses;