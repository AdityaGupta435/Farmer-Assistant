const vegetables = [
  // =====================================================
  // 1. Tomato
  // =====================================================
  {
    name: "Tomato",
    localNames: ["टमाटर", "टोमॅटो"],
    description:
      "Tomato is one of the most important vegetable crops grown across India.",
    generalInformation:
      "Tomato is cultivated in different seasons depending on the region. It is widely used as a fresh vegetable and for processing.",
    category: "vegetable",

    image: {
      url: "",
      alt: "Tomato plant with ripe tomatoes",
      searchTerm: "tomato crop plant India"
    },

    suitableSoils: [
      "well-drained loam",
      "sandy loam",
      "clay loam"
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
      "Telangana",
      "Madhya Pradesh"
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
      "Moderately warm conditions are suitable. Extreme heat and prolonged waterlogging can affect production.",

    sowingMonths: [6, 7, 9, 10, 11, 1, 2],

    durationDays: {
      min: 90,
      max: 150
    },

    spacing: {
      row: 60,
      plant: 45,
      unit: "cm"
    },

    seedRate: {
      value: 0.2,
      unit: "kg/acre"
    },

    sowingInfo:
      "Tomato is commonly established through nursery-raised seedlings. Transplant healthy seedlings at the locally recommended age and spacing.",

    fertilizerInfo:
      "Apply nutrients based on soil testing and local recommendations. Balanced nitrogen, phosphorus and potassium are important.",

    irrigationInfo:
      "Maintain uniform soil moisture, particularly during flowering and fruit development. Avoid waterlogging.",

    pestInfo:
      "Fruit borer, whitefly, aphids, thrips and leaf miner may occur.",

    diseaseInfo:
      "Early blight, late blight, bacterial wilt and viral diseases may occur.",

    preventionInfo:
      "Use healthy seedlings, resistant or recommended varieties, crop rotation, field sanitation and regular pest monitoring.",

    expectedYield: {
      min: 80,
      max: 200,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest fruits at the maturity stage required for fresh market or processing. Handle fruits carefully to reduce damage.",

    isActive: true
  },

  // =====================================================
  // 2. Potato
  // =====================================================
  {
    name: "Potato",
    localNames: ["आलू", "बटाटा"],
    description:
      "Potato is an important tuber vegetable cultivated mainly during the cool season.",
    generalInformation:
      "Potato is generally grown during Rabi in many parts of India. It is an important food crop and requires well-drained soil.",
    category: "vegetable",

    image: {
      url: "",
      alt: "Potato plants and tubers",
      searchTerm: "potato crop plant tubers India"
    },

    suitableSoils: [
      "sandy loam",
      "loam",
      "well-drained alluvial"
    ],

    suitableSeasons: ["rabi"],

    suitableRegions: [
      "Uttar Pradesh",
      "West Bengal",
      "Bihar",
      "Gujarat",
      "Punjab"
    ],

    temperature: {
      min: 15,
      max: 25
    },

    rainfall: {
      min: 50,
      max: 75
    },

    waterRequirement: "medium",

    climate:
      "Cool conditions during tuber development are generally suitable.",

    sowingMonths: [10, 11],

    durationDays: {
      min: 80,
      max: 120
    },

    spacing: {
      row: 45,
      plant: 20,
      unit: "cm"
    },

    seedRate: {
      value: 800,
      unit: "kg/acre"
    },

    sowingInfo:
      "Use healthy certified seed tubers or recommended planting material. Proper soil preparation and earthing-up are important.",

    fertilizerInfo:
      "Apply fertilizer based on soil testing and local potato recommendations. Potassium is important for tuber development.",

    irrigationInfo:
      "Maintain adequate moisture during stolon and tuber development. Avoid excessive moisture and waterlogging.",

    pestInfo:
      "Potato tuber moth, aphids and other insect pests may occur.",

    diseaseInfo:
      "Late blight, early blight, bacterial wilt and viral diseases are important concerns.",

    preventionInfo:
      "Use healthy seed, crop rotation, field sanitation and recommended disease-resistant varieties.",

    expectedYield: {
      min: 70,
      max: 150,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest after vines mature and tubers reach the desired size. Cure and store tubers under suitable conditions.",

    isActive: true
  },

  // =====================================================
  // 3. Onion
  // =====================================================
  {
    name: "Onion",
    localNames: ["प्याज", "कांदा"],
    description:
      "Onion is one of India's major vegetable and commercial horticultural crops.",
    generalInformation:
      "Onion is cultivated in different seasons across India. Maharashtra is one of the major onion-producing regions.",
    category: "vegetable",

    image: {
      url: "",
      alt: "Onion crop and bulbs",
      searchTerm: "onion crop bulbs India"
    },

    suitableSoils: [
      "well-drained loam",
      "sandy loam",
      "alluvial"
    ],

    suitableSeasons: [
      "kharif",
      "rabi"
    ],

    suitableRegions: [
      "Maharashtra",
      "Karnataka",
      "Gujarat",
      "Madhya Pradesh",
      "Rajasthan"
    ],

    temperature: {
      min: 13,
      max: 30
    },

    rainfall: {
      min: 50,
      max: 75
    },

    waterRequirement: "medium",

    climate:
      "Moderate temperatures are suitable during vegetative growth, while relatively dry conditions are preferred near bulb maturity.",

    sowingMonths: [6, 7, 10, 11, 12],

    durationDays: {
      min: 100,
      max: 150
    },

    spacing: {
      row: 15,
      plant: 10,
      unit: "cm"
    },

    seedRate: {
      value: 3,
      unit: "kg/acre"
    },

    sowingInfo:
      "Onion is commonly raised through nursery seedlings. Transplant healthy seedlings at recommended spacing.",

    fertilizerInfo:
      "Apply nutrients according to soil testing and locally recommended onion practices. Avoid excessive nitrogen near maturity.",

    irrigationInfo:
      "Maintain uniform moisture during bulb development. Stop irrigation before harvest according to local recommendations.",

    pestInfo:
      "Thrips and onion maggot-like pests may cause damage.",

    diseaseInfo:
      "Purple blotch, downy mildew, basal rot and other diseases may occur.",

    preventionInfo:
      "Use healthy seedlings, crop rotation, field sanitation, proper drainage and regular monitoring.",

    expectedYield: {
      min: 80,
      max: 200,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest when tops bend and bulbs mature. Cure bulbs properly before storage.",

    isActive: true
  },

  // =====================================================
  // 4. Brinjal
  // =====================================================
  {
    name: "Brinjal",
    localNames: ["बैंगन", "वांगी", "Eggplant"],
    description:
      "Brinjal is a widely cultivated warm-season vegetable crop.",
    generalInformation:
      "Brinjal is grown throughout India and is available in many fruit shapes, sizes and colours.",
    category: "vegetable",

    image: {
      url: "",
      alt: "Brinjal eggplant plant",
      searchTerm: "brinjal eggplant crop India"
    },

    suitableSoils: [
      "loam",
      "sandy loam",
      "clay loam"
    ],

    suitableSeasons: [
      "kharif",
      "rabi",
      "summer"
    ],

    suitableRegions: [
      "Maharashtra",
      "West Bengal",
      "Bihar",
      "Karnataka",
      "Odisha"
    ],

    temperature: {
      min: 22,
      max: 32
    },

    rainfall: {
      min: 60,
      max: 100
    },

    waterRequirement: "medium",

    climate:
      "Warm climate with adequate moisture and good drainage is suitable.",

    sowingMonths: [6, 7, 9, 10, 1, 2],

    durationDays: {
      min: 100,
      max: 180
    },

    spacing: {
      row: 60,
      plant: 45,
      unit: "cm"
    },

    seedRate: {
      value: 0.2,
      unit: "kg/acre"
    },

    sowingInfo:
      "Raise seedlings in a nursery and transplant healthy plants at recommended spacing.",

    fertilizerInfo:
      "Use soil-test-based nutrient management with balanced application of major and micronutrients.",

    irrigationInfo:
      "Maintain regular moisture during flowering and fruit development. Avoid waterlogging.",

    pestInfo:
      "Shoot and fruit borer, aphids, jassids and whiteflies may occur.",

    diseaseInfo:
      "Bacterial wilt, little leaf and fungal leaf diseases may occur.",

    preventionInfo:
      "Use resistant varieties where available, healthy seedlings, crop rotation and regular pest monitoring.",

    expectedYield: {
      min: 60,
      max: 150,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest fruits while they are tender and before excessive seed development.",

    isActive: true
  },

  // =====================================================
  // 5. Cabbage
  // =====================================================
  {
    name: "Cabbage",
    localNames: ["पत्तागोभी", "कोबी"],
    description:
      "Cabbage is an important cool-season leafy vegetable.",
    generalInformation:
      "Cabbage is mainly grown under cool conditions and is generally established through nursery-raised seedlings.",
    category: "vegetable",

    image: {
      url: "",
      alt: "Cabbage crop",
      searchTerm: "cabbage crop field India"
    },

    suitableSoils: [
      "loam",
      "sandy loam",
      "clay loam"
    ],

    suitableSeasons: ["rabi"],

    suitableRegions: [
      "West Bengal",
      "Odisha",
      "Bihar",
      "Maharashtra",
      "Karnataka"
    ],

    temperature: {
      min: 15,
      max: 25
    },

    rainfall: {
      min: 50,
      max: 75
    },

    waterRequirement: "medium",

    climate:
      "Cool and moderately humid conditions are generally suitable.",

    sowingMonths: [9, 10, 11],

    durationDays: {
      min: 70,
      max: 120
    },

    spacing: {
      row: 45,
      plant: 30,
      unit: "cm"
    },

    seedRate: {
      value: 0.2,
      unit: "kg/acre"
    },

    sowingInfo:
      "Raise healthy seedlings and transplant them at the recommended stage and spacing.",

    fertilizerInfo:
      "Apply nutrients according to soil testing. Adequate nitrogen and potassium support head development.",

    irrigationInfo:
      "Maintain uniform soil moisture during head formation. Avoid waterlogging.",

    pestInfo:
      "Diamondback moth, cabbage caterpillar and aphids may occur.",

    diseaseInfo:
      "Black rot, clubroot and downy mildew may occur.",

    preventionInfo:
      "Use healthy seedlings, crop rotation, proper drainage and integrated pest management.",

    expectedYield: {
      min: 80,
      max: 200,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest firm, well-developed heads before they become over-mature.",

    isActive: true
  },

  // =====================================================
  // 6. Cauliflower
  // =====================================================
  {
    name: "Cauliflower",
    localNames: ["फूलगोभी", "फ्लॉवर"],
    description:
      "Cauliflower is a major cool-season vegetable grown throughout India.",
    generalInformation:
      "Cauliflower requires suitable temperature for proper curd formation. Different varieties are adapted to different seasons.",
    category: "vegetable",

    image: {
      url: "",
      alt: "Cauliflower crop",
      searchTerm: "cauliflower crop field India"
    },

    suitableSoils: [
      "loam",
      "sandy loam",
      "clay loam"
    ],

    suitableSeasons: [
      "kharif",
      "rabi"
    ],

    suitableRegions: [
      "West Bengal",
      "Bihar",
      "Uttar Pradesh",
      "Maharashtra",
      "Karnataka"
    ],

    temperature: {
      min: 15,
      max: 25
    },

    rainfall: {
      min: 50,
      max: 75
    },

    waterRequirement: "medium",

    climate:
      "Cool to moderately cool conditions are suitable for curd formation.",

    sowingMonths: [6, 7, 9, 10, 11],

    durationDays: {
      min: 70,
      max: 130
    },

    spacing: {
      row: 45,
      plant: 45,
      unit: "cm"
    },

    seedRate: {
      value: 0.2,
      unit: "kg/acre"
    },

    sowingInfo:
      "Select varieties according to the local season and raise healthy nursery seedlings before transplanting.",

    fertilizerInfo:
      "Apply balanced nutrients according to soil testing and local recommendations.",

    irrigationInfo:
      "Maintain uniform soil moisture during curd development. Avoid prolonged waterlogging.",

    pestInfo:
      "Diamondback moth, aphids and caterpillars may occur.",

    diseaseInfo:
      "Downy mildew, black rot and clubroot may occur.",

    preventionInfo:
      "Use healthy seedlings, crop rotation, field sanitation, proper drainage and pest monitoring.",

    expectedYield: {
      min: 60,
      max: 150,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest compact white curds before they become loose or discoloured.",

    isActive: true
  },

  // =====================================================
  // 7. Okra
  // =====================================================
  {
    name: "Okra",
    localNames: ["भिंडी", "भेंडी", "Lady Finger"],
    description:
      "Okra is an important warm-season vegetable crop.",
    generalInformation:
      "Okra is cultivated for tender green pods and performs well under warm conditions.",
    category: "vegetable",

    image: {
      url: "",
      alt: "Okra plant with green pods",
      searchTerm: "okra crop lady finger India"
    },

    suitableSoils: [
      "loam",
      "sandy loam",
      "well-drained black soil"
    ],

    suitableSeasons: [
      "kharif",
      "summer"
    ],

    suitableRegions: [
      "Maharashtra",
      "Gujarat",
      "Karnataka",
      "Andhra Pradesh",
      "Tamil Nadu"
    ],

    temperature: {
      min: 24,
      max: 35
    },

    rainfall: {
      min: 50,
      max: 100
    },

    waterRequirement: "medium",

    climate:
      "Warm and humid conditions with good drainage are suitable.",

    sowingMonths: [6, 7, 2, 3],

    durationDays: {
      min: 60,
      max: 120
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
      "Direct sow healthy seed in well-prepared soil. Soaking or appropriate seed treatment may improve establishment.",

    fertilizerInfo:
      "Apply balanced nutrients based on soil testing and local recommendations.",

    irrigationInfo:
      "Maintain adequate moisture during flowering and pod development. Avoid excessive irrigation.",

    pestInfo:
      "Shoot and fruit borer, jassids, aphids and whiteflies may occur.",

    diseaseInfo:
      "Yellow vein mosaic disease, powdery mildew and wilt may occur.",

    preventionInfo:
      "Use resistant varieties, healthy seed, vector monitoring, crop rotation and field sanitation.",

    expectedYield: {
      min: 40,
      max: 100,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest tender pods frequently before they become fibrous.",

    isActive: true
  },

  // =====================================================
  // 8. Green Chilli
  // =====================================================
  {
    name: "Green Chilli",
    localNames: ["हरी मिर्च", "हिरवी मिरची"],
    description:
      "Green chilli is an important vegetable and spice crop cultivated in many parts of India.",
    generalInformation:
      "Chilli can be grown for green pods or dry spice. Green chilli production requires suitable warm conditions and regular crop management.",
    category: "vegetable",

    image: {
      url: "",
      alt: "Green chilli plant",
      searchTerm: "green chilli crop India"
    },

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
      "Andhra Pradesh",
      "Telangana",
      "Karnataka",
      "Maharashtra",
      "Tamil Nadu"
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
      "Warm climate with moderate moisture and good drainage is suitable.",

    sowingMonths: [6, 7, 9, 10, 1, 2],

    durationDays: {
      min: 120,
      max: 200
    },

    spacing: {
      row: 60,
      plant: 45,
      unit: "cm"
    },

    seedRate: {
      value: 0.3,
      unit: "kg/acre"
    },

    sowingInfo:
      "Raise healthy seedlings and transplant them at suitable age and spacing.",

    fertilizerInfo:
      "Use soil-test-based balanced nutrient management and avoid excessive nitrogen.",

    irrigationInfo:
      "Maintain regular soil moisture during flowering and fruit development. Avoid waterlogging.",

    pestInfo:
      "Thrips, mites, aphids and fruit borers may occur.",

    diseaseInfo:
      "Leaf curl, anthracnose, damping-off and wilt may occur.",

    preventionInfo:
      "Use healthy seedlings, resistant varieties where available, crop rotation, sanitation and vector monitoring.",

    expectedYield: {
      min: 30,
      max: 80,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest green fruits at the desired maturity stage and handle carefully.",

    isActive: true
  },

  // =====================================================
  // 9. Capsicum
  // =====================================================
  {
    name: "Capsicum",
    localNames: ["शिमला मिर्च", "ढोबळी मिरची", "Bell Pepper"],
    description:
      "Capsicum is a high-value vegetable crop grown under suitable open-field or protected conditions.",
    generalInformation:
      "Capsicum prefers moderate temperatures and is sensitive to extreme heat. It is often grown in protected cultivation in unsuitable climates.",
    category: "vegetable",

    image: {
      url: "",
      alt: "Capsicum bell pepper plant",
      searchTerm: "capsicum bell pepper crop India"
    },

    suitableSoils: [
      "loam",
      "sandy loam",
      "well-drained soils"
    ],

    suitableSeasons: [
      "rabi",
      "summer"
    ],

    suitableRegions: [
      "Maharashtra",
      "Karnataka",
      "Himachal Pradesh",
      "Uttarakhand",
      "Tamil Nadu"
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
      "Moderate temperatures are preferred; extreme heat can reduce fruit set.",

    sowingMonths: [8, 9, 10, 11],

    durationDays: {
      min: 120,
      max: 180
    },

    spacing: {
      row: 45,
      plant: 45,
      unit: "cm"
    },

    seedRate: {
      value: 0.1,
      unit: "kg/acre"
    },

    sowingInfo:
      "Raise seedlings under suitable nursery conditions and transplant healthy plants.",

    fertilizerInfo:
      "Apply balanced nutrients based on soil testing and crop stage.",

    irrigationInfo:
      "Maintain uniform moisture using efficient irrigation where possible. Avoid waterlogging.",

    pestInfo:
      "Thrips, aphids, mites and whiteflies may occur.",

    diseaseInfo:
      "Leaf curl, bacterial wilt, damping-off and fungal diseases may occur.",

    preventionInfo:
      "Use healthy seedlings, clean nursery practices, crop rotation and regular monitoring.",

    expectedYield: {
      min: 50,
      max: 150,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest fruits at green or coloured maturity according to market requirement.",

    isActive: true
  },

  // =====================================================
  // 10. Carrot
  // =====================================================
  {
    name: "Carrot",
    localNames: ["गाजर", "Carrot"],
    description:
      "Carrot is a cool-season root vegetable cultivated mainly during Rabi.",
    generalInformation:
      "Carrot requires loose, well-drained soil for proper root development. Soil compaction can cause misshapen roots.",
    category: "vegetable",

    image: {
      url: "",
      alt: "Carrot crop with roots",
      searchTerm: "carrot crop roots India"
    },

    suitableSoils: [
      "sandy loam",
      "loam",
      "deep loose soil"
    ],

    suitableSeasons: ["rabi"],

    suitableRegions: [
      "Punjab",
      "Haryana",
      "Uttar Pradesh",
      "Maharashtra",
      "Karnataka"
    ],

    temperature: {
      min: 15,
      max: 25
    },

    rainfall: {
      min: 40,
      max: 60
    },

    waterRequirement: "medium",

    climate:
      "Cool conditions and loose soil are preferred for good root development.",

    sowingMonths: [9, 10, 11],

    durationDays: {
      min: 70,
      max: 120
    },

    spacing: {
      row: 30,
      plant: 5,
      unit: "cm"
    },

    seedRate: {
      value: 2,
      unit: "kg/acre"
    },

    sowingInfo:
      "Directly sow seed in a fine, loose seedbed. Avoid stones and compact soil.",

    fertilizerInfo:
      "Use well-decomposed organic matter and soil-test-based fertilizer. Avoid excessive nitrogen.",

    irrigationInfo:
      "Maintain uniform moisture for good root development. Avoid sudden moisture fluctuations.",

    pestInfo:
      "Aphids and soil pests may occur.",

    diseaseInfo:
      "Leaf blight and root rot may occur.",

    preventionInfo:
      "Use healthy seed, crop rotation, proper drainage and field sanitation.",

    expectedYield: {
      min: 60,
      max: 120,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest roots when they reach marketable size and quality.",

    isActive: true
  },

  // =====================================================
  // 11. Radish
  // =====================================================
  {
    name: "Radish",
    localNames: ["मूली", "मुळा"],
    description:
      "Radish is a fast-growing root vegetable commonly cultivated during cool seasons.",
    generalInformation:
      "Radish develops best in loose soil and is suitable for short-duration vegetable production.",
    category: "vegetable",

    image: {
      url: "",
      alt: "Radish crop",
      searchTerm: "radish crop roots India"
    },

    suitableSoils: [
      "sandy loam",
      "loam",
      "well-drained soil"
    ],

    suitableSeasons: [
      "rabi",
      "summer"
    ],

    suitableRegions: [
      "Maharashtra",
      "Punjab",
      "Haryana",
      "Uttar Pradesh",
      "Karnataka"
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
      "Cool weather is generally suitable for tender, good-quality roots.",

    sowingMonths: [9, 10, 11, 12, 1, 2],

    durationDays: {
      min: 30,
      max: 60
    },

    spacing: {
      row: 20,
      plant: 5,
      unit: "cm"
    },

    seedRate: {
      value: 4,
      unit: "kg/acre"
    },

    sowingInfo:
      "Direct sow seed in a fine seedbed. Maintain uniform spacing to obtain straight roots.",

    fertilizerInfo:
      "Use soil-test-based nutrient management and well-decomposed organic matter.",

    irrigationInfo:
      "Provide regular moisture and avoid prolonged dryness or waterlogging.",

    pestInfo:
      "Aphids, flea beetles and caterpillars may occur.",

    diseaseInfo:
      "Downy mildew, white rust and root diseases may occur.",

    preventionInfo:
      "Use healthy seed, crop rotation, proper drainage and field sanitation.",

    expectedYield: {
      min: 50,
      max: 120,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest roots while tender and before excessive maturity.",

    isActive: true
  },

  // =====================================================
  // 12. Beetroot
  // =====================================================
  {
    name: "Beetroot",
    localNames: ["चुकंदर", "बीट"],
    description:
      "Beetroot is a cool-season root vegetable grown in suitable regions.",
    generalInformation:
      "Beetroot develops edible swollen roots and performs well in loose, fertile and well-drained soil.",
    category: "vegetable",

    image: {
      url: "",
      alt: "Beetroot crop",
      searchTerm: "beetroot crop India"
    },

    suitableSoils: [
      "sandy loam",
      "loam",
      "well-drained soil"
    ],

    suitableSeasons: ["rabi"],

    suitableRegions: [
      "Maharashtra",
      "Karnataka",
      "Tamil Nadu",
      "Punjab",
      "Haryana"
    ],

    temperature: {
      min: 15,
      max: 25
    },

    rainfall: {
      min: 40,
      max: 60
    },

    waterRequirement: "medium",

    climate:
      "Cool and moderate conditions are suitable for good root development.",

    sowingMonths: [9, 10, 11, 12],

    durationDays: {
      min: 60,
      max: 100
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
      "Direct sow seed in loose soil and thin seedlings to maintain appropriate spacing.",

    fertilizerInfo:
      "Apply balanced nutrients based on soil-test recommendations.",

    irrigationInfo:
      "Maintain uniform soil moisture during root development.",

    pestInfo:
      "Aphids and leaf-feeding insects may occur.",

    diseaseInfo:
      "Leaf spots and root diseases may occur.",

    preventionInfo:
      "Use healthy seed, crop rotation, proper drainage and field sanitation.",

    expectedYield: {
      min: 50,
      max: 100,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest when roots reach suitable marketable size.",

    isActive: true
  },

  // =====================================================
  // 13. Peas
  // =====================================================
  {
    name: "Garden Pea",
    localNames: ["मटर", "वाटाणा"],
    description:
      "Garden pea is a cool-season vegetable grown mainly during Rabi.",
    generalInformation:
      "Garden pea is cultivated for tender green pods and seeds. Cool weather supports good flowering and pod development.",
    category: "vegetable",

    image: {
      url: "",
      alt: "Green pea plants and pods",
      searchTerm: "green pea crop India"
    },

    suitableSoils: [
      "loam",
      "sandy loam",
      "well-drained clay loam"
    ],

    suitableSeasons: ["rabi"],

    suitableRegions: [
      "Uttar Pradesh",
      "Punjab",
      "Haryana",
      "Madhya Pradesh",
      "Maharashtra"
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
      "Cool conditions are preferred for good pod development.",

    sowingMonths: [10, 11],

    durationDays: {
      min: 60,
      max: 100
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
      "Direct sow healthy seed during the locally recommended Rabi period.",

    fertilizerInfo:
      "Use soil-test-based nutrient management and balanced fertilizer application.",

    irrigationInfo:
      "Maintain adequate moisture during flowering and pod development. Avoid waterlogging.",

    pestInfo:
      "Aphids, pod borers and pea leaf miner may occur.",

    diseaseInfo:
      "Powdery mildew, rust and wilt may occur.",

    preventionInfo:
      "Use healthy seed, crop rotation, recommended varieties and regular monitoring.",

    expectedYield: {
      min: 30,
      max: 70,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest tender green pods at the appropriate market stage.",

    isActive: true
  },

  // =====================================================
  // 14. Spinach
  // =====================================================
  {
    name: "Spinach",
    localNames: ["पालक", "पालक भाजी"],
    description:
      "Spinach is a fast-growing leafy vegetable cultivated for its tender leaves.",
    generalInformation:
      "Spinach can be cultivated in suitable cool to moderate conditions and is commonly harvested multiple times.",
    category: "vegetable",

    image: {
      url: "",
      alt: "Spinach leafy vegetable crop",
      searchTerm: "spinach crop field India"
    },

    suitableSoils: [
      "loam",
      "sandy loam",
      "fertile well-drained soil"
    ],

    suitableSeasons: [
      "rabi",
      "summer"
    ],

    suitableRegions: [
      "Maharashtra",
      "Karnataka",
      "Punjab",
      "Haryana",
      "Uttar Pradesh"
    ],

    temperature: {
      min: 15,
      max: 25
    },

    rainfall: {
      min: 40,
      max: 60
    },

    waterRequirement: "medium",

    climate:
      "Cool to moderate climate is suitable for tender leaf production.",

    sowingMonths: [9, 10, 11, 12, 1, 2],

    durationDays: {
      min: 30,
      max: 60
    },

    spacing: {
      row: 20,
      plant: 5,
      unit: "cm"
    },

    seedRate: {
      value: 4,
      unit: "kg/acre"
    },

    sowingInfo:
      "Direct sow seed in a well-prepared seedbed. Staggered sowing can support continuous harvest.",

    fertilizerInfo:
      "Use well-decomposed organic matter and balanced nutrients based on soil testing.",

    irrigationInfo:
      "Provide regular moisture for tender leaf production while avoiding waterlogging.",

    pestInfo:
      "Aphids, leaf miners and caterpillars may occur.",

    diseaseInfo:
      "Leaf spots and downy mildew may occur.",

    preventionInfo:
      "Use healthy seed, crop rotation, proper spacing, drainage and field sanitation.",

    expectedYield: {
      min: 30,
      max: 80,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest tender leaves or whole plants according to market requirement.",

    isActive: true
  },

  // =====================================================
  // 15. Bottle Gourd
  // =====================================================
  {
    name: "Bottle Gourd",
    localNames: ["लौकी", "दुधी भोपळा", "Dudhi"],
    description:
      "Bottle gourd is a warm-season cucurbit vegetable grown widely in India.",
    generalInformation:
      "Bottle gourd is cultivated for tender fruits and performs well in warm conditions with adequate moisture.",
    category: "vegetable",

    image: {
      url: "",
      alt: "Bottle gourd vine and fruits",
      searchTerm: "bottle gourd crop India"
    },

    suitableSoils: [
      "sandy loam",
      "loam",
      "well-drained alluvial"
    ],

    suitableSeasons: [
      "kharif",
      "summer"
    ],

    suitableRegions: [
      "Maharashtra",
      "Uttar Pradesh",
      "Bihar",
      "Karnataka",
      "West Bengal"
    ],

    temperature: {
      min: 24,
      max: 35
    },

    rainfall: {
      min: 50,
      max: 100
    },

    waterRequirement: "medium",

    climate:
      "Warm conditions with adequate moisture are suitable.",

    sowingMonths: [6, 7, 2, 3],

    durationDays: {
      min: 90,
      max: 150
    },

    spacing: {
      row: 200,
      plant: 100,
      unit: "cm"
    },

    seedRate: {
      value: 2,
      unit: "kg/acre"
    },

    sowingInfo:
      "Direct sow seed in prepared pits or beds. Provide support or trellis where appropriate.",

    fertilizerInfo:
      "Apply well-decomposed organic matter and balanced nutrients according to soil testing.",

    irrigationInfo:
      "Maintain adequate moisture during vine growth and fruit development.",

    pestInfo:
      "Fruit flies, aphids and beetles may occur.",

    diseaseInfo:
      "Powdery mildew, downy mildew and viral diseases may occur.",

    preventionInfo:
      "Use healthy seed, crop rotation, field sanitation and regular pest monitoring.",

    expectedYield: {
      min: 80,
      max: 180,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest tender fruits regularly before they become over-mature.",

    isActive: true
  },

  // =====================================================
  // 16. Bitter Gourd
  // =====================================================
  {
    name: "Bitter Gourd",
    localNames: ["कारले", "करेला", "Karela"],
    description:
      "Bitter gourd is an important warm-season cucurbit vegetable.",
    generalInformation:
      "Bitter gourd is cultivated for tender fruits and is suited to warm climates with adequate moisture.",
    category: "vegetable",

    image: {
      url: "",
      alt: "Bitter gourd vine and fruits",
      searchTerm: "bitter gourd crop India"
    },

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
      "West Bengal"
    ],

    temperature: {
      min: 24,
      max: 35
    },

    rainfall: {
      min: 50,
      max: 100
    },

    waterRequirement: "medium",

    climate:
      "Warm and humid conditions with good drainage are generally suitable.",

    sowingMonths: [6, 7, 2, 3],

    durationDays: {
      min: 90,
      max: 150
    },

    spacing: {
      row: 200,
      plant: 100,
      unit: "cm"
    },

    seedRate: {
      value: 2,
      unit: "kg/acre"
    },

    sowingInfo:
      "Direct sow seed in suitable beds or pits and provide support for climbing vines.",

    fertilizerInfo:
      "Use soil-test-based nutrient management and well-decomposed organic matter.",

    irrigationInfo:
      "Maintain adequate moisture throughout crop development, especially during flowering and fruiting.",

    pestInfo:
      "Fruit fly, aphids and beetles may occur.",

    diseaseInfo:
      "Powdery mildew, downy mildew and viral diseases may occur.",

    preventionInfo:
      "Use healthy seed, crop rotation, field sanitation and integrated pest management.",

    expectedYield: {
      min: 50,
      max: 120,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest tender green fruits frequently according to market requirements.",

    isActive: true
  },

  // =====================================================
  // 17. Ridge Gourd
  // =====================================================
  {
    name: "Ridge Gourd",
    localNames: ["तुरई", "दोडका", "Turai"],
    description:
      "Ridge gourd is a warm-season climbing vegetable crop.",
    generalInformation:
      "Ridge gourd is cultivated for tender fruits and requires warm weather, adequate moisture and support for vine growth.",
    category: "vegetable",

    image: {
      url: "",
      alt: "Ridge gourd vine and fruits",
      searchTerm: "ridge gourd crop India"
    },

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
      "West Bengal"
    ],

    temperature: {
      min: 24,
      max: 35
    },

    rainfall: {
      min: 50,
      max: 100
    },

    waterRequirement: "medium",

    climate:
      "Warm climate with adequate moisture is suitable.",

    sowingMonths: [6, 7, 2, 3],

    durationDays: {
      min: 90,
      max: 150
    },

    spacing: {
      row: 200,
      plant: 100,
      unit: "cm"
    },

    seedRate: {
      value: 2,
      unit: "kg/acre"
    },

    sowingInfo:
      "Direct sow seed and provide a suitable trellis or support system.",

    fertilizerInfo:
      "Apply balanced nutrients and organic matter based on soil-test recommendations.",

    irrigationInfo:
      "Maintain regular moisture during flowering and fruit development.",

    pestInfo:
      "Fruit flies, beetles and sucking pests may occur.",

    diseaseInfo:
      "Powdery mildew, downy mildew and viral diseases may occur.",

    preventionInfo:
      "Use healthy seed, crop rotation, field sanitation and regular monitoring.",

    expectedYield: {
      min: 60,
      max: 140,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest tender fruits regularly before they become fibrous.",

    isActive: true
  },

  // =====================================================
  // 18. Sponge Gourd
  // =====================================================
  {
    name: "Sponge Gourd",
    localNames: ["घोसाळे", "नेनुआ", "Nenua"],
    description:
      "Sponge gourd is a warm-season cucurbit vegetable cultivated for tender fruits.",
    generalInformation:
      "Sponge gourd is a climbing vegetable requiring warm conditions and suitable support.",
    category: "vegetable",

    image: {
      url: "",
      alt: "Sponge gourd vine and fruits",
      searchTerm: "sponge gourd crop India"
    },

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
      "Bihar",
      "Uttar Pradesh",
      "West Bengal"
    ],

    temperature: {
      min: 24,
      max: 35
    },

    rainfall: {
      min: 50,
      max: 100
    },

    waterRequirement: "medium",

    climate:
      "Warm and moderately humid conditions are suitable.",

    sowingMonths: [6, 7, 2, 3],

    durationDays: {
      min: 90,
      max: 150
    },

    spacing: {
      row: 200,
      plant: 100,
      unit: "cm"
    },

    seedRate: {
      value: 2,
      unit: "kg/acre"
    },

    sowingInfo:
      "Direct sow seed in prepared beds or pits and provide vine support.",

    fertilizerInfo:
      "Apply balanced nutrients according to soil testing and local recommendations.",

    irrigationInfo:
      "Maintain adequate moisture during flowering and fruiting.",

    pestInfo:
      "Fruit flies, aphids and beetles may occur.",

    diseaseInfo:
      "Powdery mildew, downy mildew and viral diseases may occur.",

    preventionInfo:
      "Use healthy seed, proper field sanitation, crop rotation and regular monitoring.",

    expectedYield: {
      min: 60,
      max: 140,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest tender fruits regularly for fresh vegetable markets.",

    isActive: true
  },

  // =====================================================
  // 19. Pumpkin
  // =====================================================
  {
    name: "Pumpkin",
    localNames: ["कद्दू", "भोपळा"],
    description:
      "Pumpkin is a warm-season cucurbit cultivated for mature and tender fruits.",
    generalInformation:
      "Pumpkin is a vigorous vine crop and can be grown in different regions under warm conditions.",
    category: "vegetable",

    image: {
      url: "",
      alt: "Pumpkin crop and fruits",
      searchTerm: "pumpkin crop field India"
    },

    suitableSoils: [
      "sandy loam",
      "loam",
      "well-drained alluvial"
    ],

    suitableSeasons: [
      "kharif",
      "summer"
    ],

    suitableRegions: [
      "Maharashtra",
      "Uttar Pradesh",
      "Bihar",
      "West Bengal",
      "Karnataka"
    ],

    temperature: {
      min: 24,
      max: 35
    },

    rainfall: {
      min: 50,
      max: 100
    },

    waterRequirement: "medium",

    climate:
      "Warm climate with adequate moisture and good drainage is suitable.",

    sowingMonths: [6, 7, 2, 3],

    durationDays: {
      min: 100,
      max: 160
    },

    spacing: {
      row: 250,
      plant: 150,
      unit: "cm"
    },

    seedRate: {
      value: 2,
      unit: "kg/acre"
    },

    sowingInfo:
      "Direct sow seed in pits or beds with adequate space for vine spread.",

    fertilizerInfo:
      "Apply organic matter and balanced fertilizers according to soil testing.",

    irrigationInfo:
      "Provide adequate moisture during flowering and fruit development.",

    pestInfo:
      "Fruit flies, beetles and aphids may occur.",

    diseaseInfo:
      "Powdery mildew, downy mildew and viral diseases may occur.",

    preventionInfo:
      "Use healthy seed, crop rotation, field sanitation and regular monitoring.",

    expectedYield: {
      min: 80,
      max: 180,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest mature fruits when they develop the appropriate colour and hard rind.",

    isActive: true
  },

  // =====================================================
  // 20. Cucumber
  // =====================================================
  {
    name: "Cucumber",
    localNames: ["खीरा", "काकडी", "Kakdi"],
    description:
      "Cucumber is a fast-growing warm-season cucurbit vegetable.",
    generalInformation:
      "Cucumber requires warm conditions and adequate moisture. It is commonly cultivated in open fields and protected environments.",
    category: "vegetable",

    image: {
      url: "",
      alt: "Cucumber plant and fruits",
      searchTerm: "cucumber crop India"
    },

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
      "Gujarat",
      "Tamil Nadu",
      "Uttar Pradesh"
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
      "Warm climate with adequate moisture is suitable.",

    sowingMonths: [6, 7, 2, 3],

    durationDays: {
      min: 60,
      max: 100
    },

    spacing: {
      row: 150,
      plant: 60,
      unit: "cm"
    },

    seedRate: {
      value: 2,
      unit: "kg/acre"
    },

    sowingInfo:
      "Direct sow seed in prepared beds or pits. Trellising can improve fruit quality in some systems.",

    fertilizerInfo:
      "Use balanced nutrients according to soil-test results and local recommendations.",

    irrigationInfo:
      "Maintain uniform moisture during flowering and fruit development.",

    pestInfo:
      "Fruit flies, aphids, mites and beetles may occur.",

    diseaseInfo:
      "Downy mildew, powdery mildew and viral diseases may occur.",

    preventionInfo:
      "Use healthy seed, crop rotation, sanitation and regular pest monitoring.",

    expectedYield: {
      min: 60,
      max: 150,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest fruits when tender and at the required market size.",

    isActive: true
  },

  // =====================================================
  // 21. Sweet Potato
  // =====================================================
  {
    name: "Sweet Potato",
    localNames: ["शकरकंद", "रताळे"],
    description:
      "Sweet potato is an important tuber and root vegetable suited to warm conditions.",
    generalInformation:
      "Sweet potato is grown for its nutritious storage roots and can perform under relatively diverse soil conditions with suitable drainage.",
    category: "vegetable",

    image: {
      url: "",
      alt: "Sweet potato crop",
      searchTerm: "sweet potato crop India"
    },

    suitableSoils: [
      "sandy loam",
      "loam",
      "well-drained soil"
    ],

    suitableSeasons: [
      "kharif",
      "rabi"
    ],

    suitableRegions: [
      "Odisha",
      "West Bengal",
      "Uttar Pradesh",
      "Bihar",
      "Maharashtra"
    ],

    temperature: {
      min: 21,
      max: 30
    },

    rainfall: {
      min: 75,
      max: 125
    },

    waterRequirement: "medium",

    climate:
      "Warm conditions with adequate moisture and good drainage are suitable.",

    sowingMonths: [6, 7, 8],

    durationDays: {
      min: 100,
      max: 150
    },

    spacing: {
      row: 60,
      plant: 30,
      unit: "cm"
    },

    seedRate: {
      value: null,
      unit: "vines/acre"
    },

    sowingInfo:
      "Use healthy vine cuttings or recommended planting material. Plant on suitable beds or ridges.",

    fertilizerInfo:
      "Apply balanced nutrients based on soil testing. Avoid excessive nitrogen because it may promote vines over storage roots.",

    irrigationInfo:
      "Maintain adequate moisture during establishment and root development while avoiding waterlogging.",

    pestInfo:
      "Sweet potato weevil and soil pests may occur.",

    diseaseInfo:
      "Root diseases and viral diseases may occur.",

    preventionInfo:
      "Use healthy planting material, crop rotation, field sanitation and proper drainage.",

    expectedYield: {
      min: 60,
      max: 120,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest roots when they reach suitable size and maturity. Avoid mechanical injury during digging.",

    isActive: true
  },

  // =====================================================
  // 22. Colocasia
  // =====================================================
  {
    name: "Colocasia",
    localNames: ["अरबी", "अळू", "Taro"],
    description:
      "Colocasia is a tropical root vegetable cultivated for edible corms and leaves.",
    generalInformation:
      "Colocasia prefers warm and moist conditions. Different types are grown for corms or leaves.",
    category: "vegetable",

    image: {
      url: "",
      alt: "Colocasia taro crop",
      searchTerm: "colocasia taro crop India"
    },

    suitableSoils: [
      "loam",
      "clay loam",
      "alluvial"
    ],

    suitableSeasons: ["kharif"],

    suitableRegions: [
      "Maharashtra",
      "Kerala",
      "Tamil Nadu",
      "Odisha",
      "West Bengal"
    ],

    temperature: {
      min: 21,
      max: 32
    },

    rainfall: {
      min: 100,
      max: 150
    },

    waterRequirement: "high",

    climate:
      "Warm and moist conditions are generally suitable.",

    sowingMonths: [6, 7],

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
      value: null,
      unit: "kg corms/acre"
    },

    sowingInfo:
      "Plant healthy corms or cormels in well-prepared soil during suitable moisture conditions.",

    fertilizerInfo:
      "Apply organic matter and balanced nutrients according to soil-test results.",

    irrigationInfo:
      "Maintain adequate moisture during crop development. Avoid prolonged waterlogging unless the production system specifically supports it.",

    pestInfo:
      "Leaf-feeding insects and soil pests may occur.",

    diseaseInfo:
      "Taro leaf blight and root/corm diseases may occur.",

    preventionInfo:
      "Use healthy planting material, crop rotation, field sanitation and proper drainage.",

    expectedYield: {
      min: 50,
      max: 120,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest corms after maturity. Cook edible parts properly according to local food practices.",

    isActive: true
  },

  // =====================================================
  // 23. French Bean
  // =====================================================
  {
    name: "French Bean",
    localNames: ["फ्रेंच बीन्स", "श्रावण घेवडा", "Green Bean"],
    description:
      "French bean is a vegetable legume grown for tender green pods.",
    generalInformation:
      "French bean prefers moderate temperatures and is grown for fresh green pods. Bush and climbing types are available.",
    category: "vegetable",

    image: {
      url: "",
      alt: "French bean plant with green pods",
      searchTerm: "french bean green bean crop India"
    },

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
      "Maharashtra",
      "Karnataka",
      "Himachal Pradesh",
      "Uttarakhand",
      "Tamil Nadu"
    ],

    temperature: {
      min: 15,
      max: 28
    },

    rainfall: {
      min: 50,
      max: 75
    },

    waterRequirement: "medium",

    climate:
      "Moderate temperatures are generally suitable. Extreme heat can reduce pod quality.",

    sowingMonths: [6, 7, 9, 10, 1, 2],

    durationDays: {
      min: 50,
      max: 100
    },

    spacing: {
      row: 45,
      plant: 15,
      unit: "cm"
    },

    seedRate: {
      value: 20,
      unit: "kg/acre"
    },

    sowingInfo:
      "Direct sow healthy seed in well-prepared soil. Provide support for climbing types.",

    fertilizerInfo:
      "Use soil-test-based nutrient management and avoid excessive nitrogen.",

    irrigationInfo:
      "Maintain uniform moisture during flowering and pod development.",

    pestInfo:
      "Aphids, bean fly, thrips and pod borers may occur.",

    diseaseInfo:
      "Rust, bacterial blight and fungal diseases may occur.",

    preventionInfo:
      "Use healthy seed, crop rotation, proper drainage and regular pest monitoring.",

    expectedYield: {
      min: 30,
      max: 80,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest tender pods regularly before seeds become prominent.",

    isActive: true
  },

  // =====================================================
  // 24. Drumstick
  // =====================================================
  {
    name: "Drumstick",
    localNames: ["सहजन", "शेवगा", "Moringa"],
    description:
      "Drumstick or moringa is a multipurpose vegetable and perennial tree crop.",
    generalInformation:
      "Moringa is cultivated for tender pods, leaves and other edible plant parts. It is suited to warm climates and relatively dry conditions.",
    category: "vegetable",

    image: {
      url: "",
      alt: "Moringa drumstick tree",
      searchTerm: "moringa drumstick tree crop India"
    },

    suitableSoils: [
      "sandy loam",
      "loam",
      "well-drained black soil"
    ],

    suitableSeasons: [
      "kharif",
      "rabi"
    ],

    suitableRegions: [
      "Tamil Nadu",
      "Maharashtra",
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
      min: 180,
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
      "Use healthy seedlings or suitable planting material. Spacing depends on whether the crop is managed for pods or leaves.",

    fertilizerInfo:
      "Apply organic matter and balanced nutrients based on soil-test results and local recommendations.",

    irrigationInfo:
      "Moringa is relatively drought tolerant after establishment but benefits from adequate moisture during production.",

    pestInfo:
      "Pod fly, caterpillars and sucking pests may occur.",

    diseaseInfo:
      "Root rot and fungal diseases may occur in poorly drained soils.",

    preventionInfo:
      "Use healthy planting material, proper drainage, pruning and regular field monitoring.",

    expectedYield: {
      min: null,
      max: null,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest tender pods or leaves at the locally recommended stage.",

    isActive: true
  },

  // =====================================================
  // 25. Turnip
  // =====================================================
  {
    name: "Turnip",
    localNames: ["शलजम", "Turnip"],
    description:
      "Turnip is a cool-season root vegetable cultivated mainly during Rabi.",
    generalInformation:
      "Turnip produces edible swollen roots and tender leaves. Loose soil is preferred for uniform root development.",
    category: "vegetable",

    image: {
      url: "",
      alt: "Turnip crop",
      searchTerm: "turnip crop India"
    },

    suitableSoils: [
      "sandy loam",
      "loam",
      "well-drained soil"
    ],

    suitableSeasons: ["rabi"],

    suitableRegions: [
      "Punjab",
      "Haryana",
      "Uttar Pradesh",
      "Maharashtra",
      "Karnataka"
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
      "Cool weather is suitable for tender roots.",

    sowingMonths: [9, 10, 11, 12],

    durationDays: {
      min: 40,
      max: 70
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
      "Direct sow seed in a fine seedbed and maintain suitable plant spacing.",

    fertilizerInfo:
      "Use soil-test-based nutrient management and avoid excessive nitrogen.",

    irrigationInfo:
      "Maintain uniform soil moisture during root development.",

    pestInfo:
      "Aphids and leaf-feeding insects may occur.",

    diseaseInfo:
      "Downy mildew, white rust and root diseases may occur.",

    preventionInfo:
      "Use healthy seed, crop rotation, field sanitation and proper drainage.",

    expectedYield: {
      min: 50,
      max: 100,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest roots at suitable marketable size before they become coarse.",

    isActive: true
  },

  // =====================================================
  // 26. Garlic
  // =====================================================
  {
    name: "Garlic",
    localNames: ["लहसुन", "लसूण"],
    description:
      "Garlic is an important bulb vegetable and spice crop grown mainly during Rabi.",
    generalInformation:
      "Garlic is cultivated for its bulbs and is an important commercial crop in several Indian states.",
    category: "vegetable",

    image: {
      url: "",
      alt: "Garlic crop and bulbs",
      searchTerm: "garlic crop bulbs India"
    },

    suitableSoils: [
      "well-drained loam",
      "sandy loam",
      "alluvial"
    ],

    suitableSeasons: ["rabi"],

    suitableRegions: [
      "Madhya Pradesh",
      "Rajasthan",
      "Gujarat",
      "Maharashtra",
      "Uttar Pradesh"
    ],

    temperature: {
      min: 12,
      max: 25
    },

    rainfall: {
      min: 50,
      max: 75
    },

    waterRequirement: "medium",

    climate:
      "Cool conditions during vegetative growth and relatively dry conditions near maturity are suitable.",

    sowingMonths: [10, 11],

    durationDays: {
      min: 120,
      max: 180
    },

    spacing: {
      row: 15,
      plant: 10,
      unit: "cm"
    },

    seedRate: {
      value: 200,
      unit: "kg cloves/acre"
    },

    sowingInfo:
      "Plant healthy disease-free cloves at recommended depth and spacing.",

    fertilizerInfo:
      "Use soil-test-based nutrient management and balanced fertilizer application.",

    irrigationInfo:
      "Maintain adequate moisture during bulb development and reduce irrigation near maturity.",

    pestInfo:
      "Thrips and other sucking pests may occur.",

    diseaseInfo:
      "Basal rot, purple blotch and other fungal diseases may occur.",

    preventionInfo:
      "Use healthy planting material, crop rotation, proper drainage and field sanitation.",

    expectedYield: {
      min: 30,
      max: 70,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest when leaves begin to dry and bulbs mature. Cure bulbs properly before storage.",

    isActive: true
  },

  // =====================================================
  // 27. Coriander Leaf
  // =====================================================
  {
    name: "Coriander Leaf",
    localNames: ["धनिया", "कोथिंबीर"],
    description:
      "Coriander is cultivated both as a leafy vegetable and as a seed spice.",
    generalInformation:
      "Coriander leaves are widely used as a fresh vegetable/herb. It is generally grown during cool to moderate conditions.",
    category: "vegetable",

    image: {
      url: "",
      alt: "Fresh coriander crop",
      searchTerm: "coriander leaves crop India"
    },

    suitableSoils: [
      "loam",
      "sandy loam",
      "well-drained soils"
    ],

    suitableSeasons: [
      "rabi",
      "summer"
    ],

    suitableRegions: [
      "Maharashtra",
      "Madhya Pradesh",
      "Rajasthan",
      "Gujarat",
      "Karnataka"
    ],

    temperature: {
      min: 15,
      max: 25
    },

    rainfall: {
      min: 40,
      max: 60
    },

    waterRequirement: "medium",

    climate:
      "Cool to moderate conditions are suitable for leafy growth.",

    sowingMonths: [9, 10, 11, 12, 1],

    durationDays: {
      min: 30,
      max: 70
    },

    spacing: {
      row: 20,
      plant: 5,
      unit: "cm"
    },

    seedRate: {
      value: 8,
      unit: "kg/acre"
    },

    sowingInfo:
      "Use good-quality coriander seed and sow in a fine seedbed. Split or crush seed carefully where locally recommended.",

    fertilizerInfo:
      "Use well-decomposed organic matter and balanced nutrients according to soil testing.",

    irrigationInfo:
      "Maintain uniform moisture for tender leaf production and avoid waterlogging.",

    pestInfo:
      "Aphids and sucking pests may occur.",

    diseaseInfo:
      "Powdery mildew and wilt may occur.",

    preventionInfo:
      "Use healthy seed, crop rotation, field sanitation and regular monitoring.",

    expectedYield: {
      min: 20,
      max: 50,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest tender leaves when they reach marketable size.",

    isActive: true
  },

  // =====================================================
  // 28. Sweet Corn
  // =====================================================
  {
    name: "Sweet Corn",
    localNames: ["स्वीट कॉर्न", "मधुमका"],
    description:
      "Sweet corn is harvested at the milk stage as a fresh vegetable crop.",
    generalInformation:
      "Sweet corn is a specialized type of maize grown for fresh consumption. It requires warm conditions and adequate moisture.",
    category: "vegetable",

    image: {
      url: "",
      alt: "Sweet corn crop",
      searchTerm: "sweet corn crop India"
    },

    suitableSoils: [
      "loam",
      "sandy loam",
      "well-drained alluvial"
    ],

    suitableSeasons: [
      "kharif",
      "rabi",
      "summer"
    ],

    suitableRegions: [
      "Maharashtra",
      "Karnataka",
      "Tamil Nadu",
      "Andhra Pradesh",
      "Telangana"
    ],

    temperature: {
      min: 20,
      max: 32
    },

    rainfall: {
      min: 50,
      max: 75
    },

    waterRequirement: "medium",

    climate:
      "Warm conditions with adequate moisture are suitable.",

    sowingMonths: [6, 7, 10, 11, 1, 2],

    durationDays: {
      min: 70,
      max: 100
    },

    spacing: {
      row: 60,
      plant: 20,
      unit: "cm"
    },

    seedRate: {
      value: 8,
      unit: "kg/acre"
    },

    sowingInfo:
      "Direct sow quality seed and maintain recommended spacing. Select varieties specifically suitable for sweet corn production.",

    fertilizerInfo:
      "Use soil-test-based balanced nutrient management. Split nitrogen application may be useful according to local recommendations.",

    irrigationInfo:
      "Maintain adequate moisture during flowering and grain/ear development.",

    pestInfo:
      "Fall armyworm, stem borer and other maize pests may occur.",

    diseaseInfo:
      "Leaf blights, rust and other maize diseases may occur.",

    preventionInfo:
      "Use quality seed, recommended varieties, crop rotation and regular pest monitoring.",

    expectedYield: {
      min: 50,
      max: 100,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest ears at the milk stage when kernels are tender and suitable for fresh consumption.",

    isActive: true
  },

  // =====================================================
  // 29. Broccoli
  // =====================================================
  {
    name: "Broccoli",
    localNames: ["ब्रोकोली", "Broccoli"],
    description:
      "Broccoli is a cool-season vegetable cultivated mainly in suitable Rabi conditions.",
    generalInformation:
      "Broccoli develops edible compact flower heads and prefers cool temperatures. It is increasingly cultivated for fresh markets.",
    category: "vegetable",

    image: {
      url: "",
      alt: "Broccoli crop",
      searchTerm: "broccoli crop India"
    },

    suitableSoils: [
      "loam",
      "sandy loam",
      "well-drained soils"
    ],

    suitableSeasons: ["rabi"],

    suitableRegions: [
      "Himachal Pradesh",
      "Uttarakhand",
      "Maharashtra",
      "Karnataka",
      "Tamil Nadu"
    ],

    temperature: {
      min: 15,
      max: 25
    },

    rainfall: {
      min: 50,
      max: 75
    },

    waterRequirement: "medium",

    climate:
      "Cool conditions are preferred for compact and good-quality heads.",

    sowingMonths: [9, 10, 11],

    durationDays: {
      min: 70,
      max: 120
    },

    spacing: {
      row: 45,
      plant: 45,
      unit: "cm"
    },

    seedRate: {
      value: 0.2,
      unit: "kg/acre"
    },

    sowingInfo:
      "Raise healthy nursery seedlings and transplant at the recommended stage.",

    fertilizerInfo:
      "Apply balanced nutrients based on soil testing and local recommendations.",

    irrigationInfo:
      "Maintain uniform moisture during head development and avoid waterlogging.",

    pestInfo:
      "Diamondback moth, aphids and caterpillars may occur.",

    diseaseInfo:
      "Downy mildew, black rot and other Brassica diseases may occur.",

    preventionInfo:
      "Use healthy seedlings, crop rotation, proper drainage and integrated pest management.",

    expectedYield: {
      min: 40,
      max: 100,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest compact heads before flowers open.",

    isActive: true
  },

  // =====================================================
  // 30. Lettuce
  // =====================================================
  {
    name: "Lettuce",
    localNames: ["लेट्यूस", "Lettuce"],
    description:
      "Lettuce is a cool-season leafy vegetable cultivated mainly for fresh markets.",
    generalInformation:
      "Lettuce prefers cool temperatures and is commonly grown in peri-urban and protected vegetable production systems.",
    category: "vegetable",

    image: {
      url: "",
      alt: "Lettuce leafy vegetable crop",
      searchTerm: "lettuce crop India"
    },

    suitableSoils: [
      "loam",
      "sandy loam",
      "fertile well-drained soil"
    ],

    suitableSeasons: ["rabi"],

    suitableRegions: [
      "Maharashtra",
      "Karnataka",
      "Himachal Pradesh",
      "Uttarakhand",
      "Tamil Nadu"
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
      "Cool conditions are preferred. High temperature can cause premature bolting and lower quality.",

    sowingMonths: [9, 10, 11, 12],

    durationDays: {
      min: 40,
      max: 80
    },

    spacing: {
      row: 30,
      plant: 20,
      unit: "cm"
    },

    seedRate: {
      value: 0.2,
      unit: "kg/acre"
    },

    sowingInfo:
      "Raise seedlings or direct sow depending on the production system. Maintain clean nursery conditions.",

    fertilizerInfo:
      "Use balanced nutrients based on soil testing and avoid excessive nitrogen.",

    irrigationInfo:
      "Maintain uniform moisture for tender leaves and avoid waterlogging.",

    pestInfo:
      "Aphids, caterpillars and leaf miners may occur.",

    diseaseInfo:
      "Downy mildew, damping-off and leaf spot diseases may occur.",

    preventionInfo:
      "Use healthy seed, clean nursery practices, crop rotation, proper spacing and sanitation.",

    expectedYield: {
      min: 30,
      max: 80,
      unit: "quintal/acre"
    },

    harvestInfo:
      "Harvest leaves or whole heads at the required market maturity.",

    isActive: true
  }
];

module.exports = vegetables;