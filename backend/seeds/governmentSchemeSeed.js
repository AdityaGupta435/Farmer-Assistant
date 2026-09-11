require("dotenv").config({
  path: require("path").resolve(__dirname, "../.env"),
});

const mongoose = require("mongoose");
const GovernmentScheme = require("../models/GovernmentScheme");
const connectDB = require("../config/database");

const schemes = [
  // =====================================================
  // 1. PM-KISAN
  // =====================================================

  {
    name: "Pradhan Mantri Kisan Samman Nidhi",
    shortName: "PM-KISAN",

    description:
      "A Central Sector Scheme providing income support to eligible landholding farmer families.",

    level: "central",

    state: null,

    category: "income_support",

    benefits: {
      description:
        "Income support of ₹6,000 per year, provided in three equal installments, subject to scheme eligibility and exclusions.",
      benefitType: "cash",
      amount: 6000,
      amountUnit: "INR/year",
    },

    eligibility: {
      farmerTypes: [
        "landholding_farmer_family",
      ],

      landHolding: {
        min: null,
        max: null,
        unit: "acre",
      },

      crops: [],

      states: [
        "All States and Union Territories",
      ],

      seasons: [],

      conditions: [
        "Eligible landholding farmer families",
        "State/UT administration identifies eligible beneficiaries",
        "Subject to prescribed exclusion categories",
        "eKYC is mandatory for registered farmers",
      ],
    },

    documentsRequired: [
      "Aadhaar",
      "Land ownership/land record details",
      "Bank account details",
    ],

    application: {
      method: "online",

      officialUrl: "https://pmkisan.gov.in/",

      applicationUrl:
        "https://pmkisan.gov.in/RegistrationFormupdated.aspx",

      helpline: "",
    },

    source: {
      name: "PM-KISAN, Department of Agriculture & Farmers Welfare, Government of India",

      url: "https://pmkisan.gov.in/",
    },

    lastVerified: new Date("2026-09-06"),

    isActive: true,
  },


  // =====================================================
  // 2. PMFBY
  // =====================================================

  {
    name: "Pradhan Mantri Fasal Bima Yojana",
    shortName: "PMFBY",

    description:
      "A crop insurance scheme providing financial support to farmers against crop loss or damage arising from covered unforeseen events.",

    level: "central",

    state: null,

    category: "crop_insurance",

    benefits: {
      description:
        "Crop insurance coverage for notified crops in notified areas against covered crop losses and risks under the scheme.",
      benefitType: "insurance",
      amount: null,
      amountUnit: "INR",
    },

    eligibility: {
      farmerTypes: [
        "farmer",
        "sharecropper",
        "tenant_farmer",
        "loanee_farmer",
        "non_loanee_farmer",
      ],

      landHolding: {
        min: null,
        max: null,
        unit: "acre",
      },

      crops: [
        "notified_food_crops",
        "notified_oilseeds",
        "notified_annual_commercial_crops",
        "notified_horticultural_crops",
      ],

      states: [
        "Participating States and Union Territories",
      ],

      seasons: [
        "Kharif",
        "Rabi",
      ],

      conditions: [
        "Crop must be notified in the relevant area",
        "Farmer must have insurable interest in the insured crop",
        "Non-loanee farmers must provide required land/tenancy documents where applicable",
        "Coverage and enrollment conditions depend on the notified crop and area",
      ],
    },

    documentsRequired: [
      "Aadhaar/identity document",
      "Land record or permitted land possession document",
      "Bank account details",
      "Crop details",
    ],

    application: {
      method: "online",

      officialUrl: "https://pmfby.gov.in/",

      applicationUrl:
        "https://pmfby.gov.in/farmerApplicationForm",

      helpline: "14447",
    },

    source: {
      name: "Pradhan Mantri Fasal Bima Yojana, Ministry of Agriculture & Farmers Welfare",

      url: "https://pmfby.gov.in/",
    },

    lastVerified: new Date("2026-09-06"),

    isActive: true,
  },


  // =====================================================
  // 3. SOIL HEALTH CARD
  // =====================================================

  {
    name: "Soil Health Card Scheme",
    shortName: "SHC",

    description:
      "A Government of India initiative that provides information about soil nutrient status and recommendations for fertilizers and soil amendments.",

    level: "central",

    state: null,

    category: "soil_health",

    benefits: {
      description:
        "Provides soil nutrient assessment and crop-based recommendations for fertilizer and soil amendment management.",
      benefitType: "service",
      amount: null,
      amountUnit: "INR",
    },

    eligibility: {
      farmerTypes: [
        "farmer",
      ],

      landHolding: {
        min: null,
        max: null,
        unit: "acre",
      },

      crops: [],

      states: [
        "All States and Union Territories",
      ],

      seasons: [],

      conditions: [
        "Farmer's agricultural holding can be assessed through the soil testing system",
        "Soil testing and card generation are carried out through the government soil health system",
      ],
    },

    documentsRequired: [
      "Farmer identification details",
      "Land/holding details",
      "Soil sample information",
    ],

    application: {
      method: "online",

      officialUrl: "https://soilhealth.dac.gov.in/",

      applicationUrl:
        "https://soilhealth.dac.gov.in/",

      helpline: "",
    },

    source: {
      name: "Soil Health Card Portal, Ministry of Agriculture & Farmers Welfare",

      url: "https://soilhealth.dac.gov.in/",
    },

    lastVerified: new Date("2026-09-06"),

    isActive: true,
  },


  // =====================================================
  // 4. PMKSY - PER DROP MORE CROP
  // =====================================================

  {
    name: "Pradhan Mantri Krishi Sinchayee Yojana - Per Drop More Crop",
    shortName: "PMKSY - PDMC",

    description:
      "A component of PMKSY focused on improving water-use efficiency at farm level through micro-irrigation and related water management interventions.",

    level: "central",

    state: null,

    category: "irrigation",

    benefits: {
      description:
        "Supports micro-irrigation and water-use efficiency interventions such as drip and sprinkler irrigation, subject to applicable state implementation rules.",
      benefitType: "subsidy",
      amount: null,
      amountUnit: "INR",
    },

    eligibility: {
      farmerTypes: [
        "farmer",
      ],

      landHolding: {
        min: null,
        max: null,
        unit: "acre",
      },

      crops: [
        "field_crops",
        "horticulture_crops",
        "water_intensive_crops",
      ],

      states: [
        "Participating States and Union Territories",
      ],

      seasons: [],

      conditions: [
        "Implementation is carried out through state-level planning",
        "Micro-irrigation systems include drip and sprinkler systems",
        "Eligibility and assistance depend on applicable state implementation rules",
      ],
    },

    documentsRequired: [
      "Farmer identification document",
      "Land/holding details",
      "Bank account details",
      "Required application documents as specified by the State",
    ],

    application: {
      method: "online",

      officialUrl: "https://pmksy.gov.in/",

      applicationUrl:
        "https://pmksy.gov.in/",

      helpline: "",
    },

    source: {
      name: "Pradhan Mantri Krishi Sinchayee Yojana",

      url: "https://pmksy.gov.in/",
    },

    lastVerified: new Date("2026-09-06"),

    isActive: true,
  },


  // =====================================================
  // 5. AGRICULTURE INFRASTRUCTURE FUND
  // =====================================================

  {
    name: "Agriculture Infrastructure Fund",
    shortName: "AIF",

    description:
      "A Central Sector financing facility supporting eligible post-harvest management infrastructure and community farming assets.",

    level: "central",

    state: null,

    category: "agriculture_credit",

    benefits: {
      description:
        "Provides financing support for eligible agriculture infrastructure projects, including interest subvention and credit guarantee provisions under the scheme guidelines.",
      benefitType: "interest_subvention",
      amount: null,
      amountUnit: "INR",
    },

    eligibility: {
      farmerTypes: [
        "farmer",
        "farmer_group",
        "farmer_producer_organization",
        "primary_agricultural_cooperative_society",
        "agriculture_entrepreneur",
        "startup",
        "other_eligible_entity",
      ],

      landHolding: {
        min: null,
        max: null,
        unit: "acre",
      },

      crops: [],

      states: [
        "All States and Union Territories",
      ],

      seasons: [],

      conditions: [
        "Project must fall within eligible infrastructure activities",
        "Eligible entities and projects are subject to scheme guidelines",
        "Financing is provided through eligible lending institutions",
      ],
    },

    documentsRequired: [
      "Identity documents",
      "Project proposal",
      "Land/project documents where applicable",
      "Bank/financial documents",
      "Documents required by the lending institution",
    ],

    application: {
      method: "online",

      officialUrl: "https://agriinfra.dac.gov.in/",

      applicationUrl:
        "https://agriinfra.dac.gov.in/",

      helpline: "",
    },

    source: {
      name: "Agriculture Infrastructure Fund, Department of Agriculture & Farmers Welfare",

      url: "https://agriinfra.dac.gov.in/",
    },

    lastVerified: new Date("2026-09-06"),

    isActive: true,
  },


    // =====================================================
  // 6. KISAN CREDIT CARD
  // =====================================================

  {
    name: "Kisan Credit Card",
    shortName: "KCC",

    description:
      "A credit facility providing timely and adequate agricultural and allied activity credit to eligible farmers through the banking system.",

    level: "central",

    state: null,

    category: "agriculture_credit",

    benefits: {
      description:
        "Provides flexible agricultural credit for crop cultivation, post-harvest expenses, marketing, farm asset maintenance and eligible allied agricultural activities. Government interest support is applicable subject to prevailing rules and limits.",

      benefitType: "loan",

      amount: null,

      amountUnit: "INR",
    },

    eligibility: {
      farmerTypes: [
        "farmer",
        "landholding_farmer_family",
        "sharecropper",
        "tenant_farmer",
        "farmer_group",
        "fpo",
        "cooperative",
      ],

      landHolding: {
        min: null,
        max: null,
        unit: "acre",
      },

      crops: [],

      states: [
        "All States and Union Territories",
      ],

      seasons: [],

      conditions: [
        "Individual or joint owner cultivators may apply",
        "Tenant farmers, oral lessees and sharecroppers may be eligible",
        "Farmer SHGs and Joint Liability Groups may be eligible",
        "Credit approval is subject to the lending institution's assessment and applicable rules",
        "Required land, crop and other supporting documents may be requested",
      ],
    },

    documentsRequired: [
      "Kisan Credit Card application form",
      "Identity proof",
      "Address proof",
      "Landholding proof",
      "Cropping pattern and acreage details",
      "Security documents where applicable",
    ],

    application: {
      method: "both",

      officialUrl:
        "https://www.myscheme.gov.in/schemes/kcc",

      applicationUrl:
        "https://www.myscheme.gov.in/schemes/kcc",

      helpline: "",
    },

    source: {
      name:
        "Kisan Credit Card, Ministry of Agriculture & Farmers Welfare, Government of India",

      url:
        "https://www.myscheme.gov.in/schemes/kcc",
    },

    lastVerified:
      new Date("2026-09-06"),

    isActive: true,
  },


    // =====================================================
  // 7. PRADHAN MANTRI KISAN MAANDHAN YOJANA
  // =====================================================

  {
    name: "Pradhan Mantri Kisan Maandhan Yojana",
    shortName: "PM-KMY",

    description:
      "A voluntary and contributory pension scheme providing social security to eligible small and marginal farmers.",

    level: "central",

    state: null,

    category: "pension",

    benefits: {
      description:
        "Provides a minimum assured monthly pension of ₹3,000 after attaining the age of 60 years, subject to scheme eligibility and exclusion criteria.",

      benefitType: "cash",

      amount: 3000,

      amountUnit: "INR/month",
    },

    eligibility: {
      farmerTypes: [
        "small_farmer",
        "marginal_farmer",
        "landholding_farmer_family",
      ],

      landHolding: {
        min: null,
        max: 2,
        unit: "hectare",
      },

      crops: [],

      states: [
        "All States and Union Territories",
      ],

      seasons: [],

      conditions: [
        "Applicant must generally be a small or marginal farmer",
        "Entry age must be between 18 and 40 years",
        "Scheme is voluntary and contributory",
        "Applicant must satisfy applicable exclusion criteria",
        "Monthly contribution depends on the age of entry",
      ],
    },

    documentsRequired: [
      "Aadhaar",
      "Bank account details",
      "Landholding/land record details",
      "Age/identity proof where required",
    ],

    application: {
      method: "both",

      officialUrl:
        "https://pmkmy.gov.in/",

      applicationUrl:
        "https://pmkmy.gov.in/",

      helpline: "",
    },

    source: {
      name:
        "Pradhan Mantri Kisan Maandhan Yojana, Ministry of Agriculture & Farmers Welfare",

      url:
        "https://pmkmy.gov.in/",
    },

    lastVerified:
      new Date("2026-09-06"),

    isActive: true,
  },



    // =====================================================
  // 8. PARAMPARAGAT KRISHI VIKAS YOJANA
  // =====================================================

  {
    name: "Paramparagat Krishi Vikas Yojana",
    shortName: "PKVY",

    description:
      "A government programme promoting cluster-based organic farming with support for production, certification, processing, marketing and capacity building.",

    level: "central",

    state: null,

    category: "organic_farming",

    benefits: {
      description:
        "Provides assistance of ₹31,500 per hectare over three years for promotion of organic farming, including organic inputs, marketing, packaging, branding, certification and residue analysis.",

      benefitType: "subsidy",

      amount: 31500,

      amountUnit: "INR/hectare/3 years",
    },

    eligibility: {
      farmerTypes: [
        "farmer",
        "small_farmer",
        "marginal_farmer",
        "farmer_group",
        "fpo",
        "cooperative",
      ],

      landHolding: {
        min: null,
        max: 2,
        unit: "hectare",
      },

      crops: [],

      states: [
        "All States and Union Territories",
      ],

      seasons: [],

      conditions: [
        "Organic farming activities are implemented through clusters",
        "Farmers participate in the applicable organic farming programme and cluster framework",
        "Organic certification requirements may apply",
        "Implementation is carried out through State/UT Governments",
        "Eligibility and assistance are subject to applicable scheme guidelines",
      ],
    },

    documentsRequired: [
      "Farmer identification document",
      "Landholding details",
      "Bank account details",
      "Organic farming/cluster registration documents where applicable",
      "Documents required by the implementing State/UT",
    ],

    application: {
      method: "both",

      officialUrl:
        "https://pgsindia-ncof.gov.in/",

      applicationUrl:
        "https://pgsindia-ncof.gov.in/",

      helpline: "",
    },

    source: {
      name:
        "Paramparagat Krishi Vikas Yojana, Ministry of Agriculture & Farmers Welfare",

      url:
        "https://pgsindia-ncof.gov.in/",
    },

    lastVerified:
      new Date("2026-09-06"),

    isActive: true,
  },


   // =====================================================
  // 9. Namo Shetkari Mahasanman Nidhi Yojana
  // =====================================================

  {
  name: "Namo Shetkari Mahasanman Nidhi Yojana",
  shortName: "NSMNY",

  description:
    "A Maharashtra government income support scheme providing additional financial assistance to eligible PM-KISAN farmer families through Direct Benefit Transfer.",

  level: "state",
  state: "Maharashtra",

  category: "income_support",

  benefits: {
    description:
      "Eligible farmer families receive ₹6,000 per year in three equal installments. This is provided in addition to PM-KISAN benefits.",
    benefitType: "cash",
    amount: 6000,
    amountUnit: "per year",
  },

  eligibility: {
    farmerTypes: [
      "landholding_farmer_family",
    ],

    states: [
      "Maharashtra",
    ],

    crops: [],

    seasons: [],

    landHolding: {
      min: null,
      max: null,
      unit: "acre",
    },

    conditions: [
      "Cultivable landholding farmer family",
      "Must be eligible for PM-KISAN",
      "Land holding should satisfy the applicable PM-KISAN eligibility rules",
      "Benefit is provided through Direct Benefit Transfer",
      "Aadhaar-linked bank account is required for DBT",
    ],

    dependencies: {
      requiredSchemes: [
        "PM-KISAN",
      ],
    },
  },

  documentsRequired: [
    "Aadhaar Card",
    "7/12 Extract",
    "8-A Extract",
    "Land ownership records",
    "Bank account details",
    "Aadhaar-linked bank account",
  ],

  application: {
    method: "online",

    officialUrl:
      "https://www.myscheme.gov.in/schemes/namo-shetkari-mahasanman-nidhi-yojana",

    applicationUrl:
      "https://pmkisan.gov.in/",

    helpline: "",
  },

  source: {
    name: "myScheme",
    url:
      "https://www.myscheme.gov.in/schemes/namo-shetkari-mahasanman-nidhi-yojana",
  },

  lastVerified: new Date("2026-09-07"),

  isActive: true,
},

  // =====================================================
  // 10. SUB-MISSION ON FARM MECHANIZATION
  // =====================================================

  {
    name: "Sub-Mission on Agricultural Mechanization",
    shortName: "SMAM",

    description:
      "A government programme promoting the adoption and use of agricultural machinery and farm mechanization to improve farm productivity and reduce the burden of manual operations.",

    level: "central",

    state: null,

    category: "farm_equipment",

    benefits: {
      description:
        "Support for eligible agricultural machinery and mechanization components under applicable government guidelines and state implementation rules.",

      benefitType: "subsidy",

      amount: null,

      amountUnit: "INR",
    },

    eligibility: {
      farmerTypes: [
        "farmer",
        "landholding_farmer_family",
        "small_farmer",
        "marginal_farmer",
        "farmer_group",
        "fpo",
        "cooperative",
      ],

      landHolding: {
        min: null,
        max: null,
        unit: "acre",
      },

      crops: [],

      states: [
        "All States and Union Territories",
      ],

      seasons: [],

      conditions: [
        "Eligibility depends on the selected machinery or component.",
        "Assistance is subject to applicable government guidelines.",
        "Machinery or equipment should not be purchased before required pre-sanction where applicable.",
      ],
    },

    documentsRequired: [
      "Farmer identification document",
      "Land or farm details",
      "Bank account details",
      "Documents required for the selected machinery/component",
    ],

    application: {
      method: "online",

      officialUrl:
        "https://mahadbt.maharashtra.gov.in/",

      applicationUrl:
        "https://mahadbt.maharashtra.gov.in/",

      helpline:
        "022-49150800",
    },

    source: {
      name:
        "MahaDBT Farmer Portal / Government of India Agricultural Mechanization Guidelines",

      url:
        "https://mahadbt.maharashtra.gov.in/Farmer/PDF/Scheme-SubMissionOnFarmMechanization.pdf",
    },

    lastVerified: new Date("2026-09-07"),

    isActive: true,
  },


  // =====================================================
  // 11. NATIONAL FOOD SECURITY MISSION
  // =====================================================

  {
    name: "National Food Security Mission",
    shortName: "NFSM",

    description:
      "A national agriculture programme supporting productivity and production of food grains, oilseeds and other notified crop components through applicable interventions.",

    level: "central",

    state: null,

    category: "seeds",

    benefits: {
      description:
        "Support for eligible crop production components such as quality seed, demonstrations and other interventions notified under applicable NFSM components.",

      benefitType: "subsidy",

      amount: null,

      amountUnit: "INR",
    },

    eligibility: {
      farmerTypes: [
        "farmer",
        "landholding_farmer_family",
        "small_farmer",
        "marginal_farmer",
      ],

      landHolding: {
        min: null,
        max: null,
        unit: "acre",
      },

      crops: [
        "food_grains",
        "oilseeds",
        "sugarcane",
        "cotton",
      ],

      states: [
        "Participating States and Union Territories",
      ],

      seasons: [],

      conditions: [
        "Eligibility depends on the notified NFSM component.",
        "Crop and component availability depends on state-level implementation.",
        "Benefits are subject to applicable guidelines and approved interventions.",
      ],
    },

    documentsRequired: [
      "Farmer identification document",
      "Land or cultivation details",
      "Bank account details",
      "Documents required for the selected component",
    ],

    application: {
      method: "online",

      officialUrl:
        "https://mahadbt.maharashtra.gov.in/",

      applicationUrl:
        "https://mahadbt.maharashtra.gov.in/",

      helpline:
        "022-49150800",
    },

    source: {
      name:
        "MahaDBT Farmer Portal / Department of Agriculture",

      url:
        "https://mahadbt.maharashtra.gov.in/",
    },

    lastVerified: new Date("2026-09-07"),

    isActive: true,
  },


  // =====================================================
  // 12. STATE AGRICULTURE MECHANIZATION SCHEME
  // =====================================================

  {
    name: "State Agriculture Mechanization Scheme",
    shortName: "SAMS",

    description:
      "A Maharashtra agriculture scheme supporting eligible farm mechanization components and agricultural machinery through the state implementation framework.",

    level: "state",

    state: "Maharashtra",

    category: "farm_equipment",

    benefits: {
      description:
        "Financial assistance for eligible agricultural machinery and mechanization components as per applicable Maharashtra government guidelines.",

      benefitType: "subsidy",

      amount: null,

      amountUnit: "INR",
    },

    eligibility: {
      farmerTypes: [
        "farmer",
        "landholding_farmer_family",
        "small_farmer",
        "marginal_farmer",
        "farmer_group",
        "fpo",
        "cooperative",
      ],

      landHolding: {
        min: null,
        max: null,
        unit: "acre",
      },

      crops: [],

      states: [
        "Maharashtra",
      ],

      seasons: [],

      conditions: [
        "Applicant must satisfy the applicable Maharashtra Agriculture Department component requirements.",
        "Selected machinery or equipment must fall under an eligible component.",
        "Application and assistance are subject to applicable scheme guidelines.",
      ],
    },

    documentsRequired: [
      "Farmer identification document",
      "Land or farm details",
      "Bank account details",
      "Documents required for selected machinery/component",
    ],

    application: {
      method: "online",

      officialUrl:
        "https://mahadbt.maharashtra.gov.in/",

      applicationUrl:
        "https://mahadbt.maharashtra.gov.in/",

      helpline:
        "022-49150800",
    },

    source: {
      name:
        "MahaDBT Farmer Portal / Maharashtra Agriculture Department",

      url:
        "https://mahadbt.maharashtra.gov.in/",
    },

    lastVerified: new Date("2026-09-07"),

    isActive: true,
  },


  // =====================================================
  // 13. MISSION FOR INTEGRATED DEVELOPMENT OF HORTICULTURE
  // =====================================================

  {
    name:
      "Mission for Integrated Development of Horticulture",

    shortName: "MIDH",

    description:
      "A horticulture development programme supporting eligible horticulture production and related components including protected cultivation and other approved interventions.",

    level: "central",

    state: null,

    category: "horticulture",

    benefits: {
      description:
        "Financial assistance for eligible horticulture and protected cultivation components under applicable guidelines.",

      benefitType: "subsidy",

      amount: null,

      amountUnit: "INR",
    },

    eligibility: {
      farmerTypes: [
        "farmer",
        "landholding_farmer_family",
        "small_farmer",
        "marginal_farmer",
        "farmer_group",
        "fpo",
        "cooperative",
      ],

      landHolding: {
        min: null,
        max: null,
        unit: "acre",
      },

      crops: [
        "horticulture_crops",
      ],

      states: [
        "Participating States and Union Territories",
      ],

      seasons: [],

      conditions: [
        "Applicant must satisfy the applicable horticulture component requirements.",
        "Eligible components and assistance depend on state-level implementation.",
        "Benefits are subject to applicable scheme guidelines.",
      ],
    },

    documentsRequired: [
      "Farmer identification document",
      "Land records",
      "Bank account details",
      "Required horticulture component documents",
    ],

    application: {
      method: "online",

      officialUrl:
        "https://mahadbt.maharashtra.gov.in/",

      applicationUrl:
        "https://mahadbt.maharashtra.gov.in/",

      helpline:
        "022-49150800",
    },

    source: {
      name:
        "MahaDBT Farmer Portal / Department of Agriculture",

      url:
        "https://mahadbt.maharashtra.gov.in/",
    },

    lastVerified: new Date("2026-09-07"),

    isActive: true,
  },


  // =====================================================
  // 14. RAINFED AREA DEVELOPMENT PROGRAMME
  // =====================================================

  {
    name: "Rainfed Area Development Programme",
    shortName: "RAD",

    description:
      "A rainfed agriculture development programme promoting integrated farming systems and allied agricultural activities in eligible areas.",

    level: "central",

    state: null,

    category: "subsidy",

    benefits: {
      description:
        "Financial assistance for eligible integrated farming system and allied agricultural activity components under applicable programme guidelines.",

      benefitType: "subsidy",

      amount: null,

      amountUnit: "INR",
    },

    eligibility: {
      farmerTypes: [
        "farmer",
        "landholding_farmer_family",
        "small_farmer",
        "marginal_farmer",
        "farmer_group",
      ],

      landHolding: {
        min: null,
        max: null,
        unit: "acre",
      },

      crops: [],

      states: [
        "Participating States and Union Territories",
      ],

      seasons: [],

      conditions: [
        "Implementation depends on approved rainfed areas and projects.",
        "Integrated Farming System practices may be required.",
        "Eligibility and assistance depend on applicable state implementation guidelines.",
      ],
    },

    documentsRequired: [
      "Farmer identification document",
      "Land or farm details",
      "Bank account details",
      "Documents required for the selected component",
    ],

    application: {
      method: "online",

      officialUrl:
        "https://mahadbt.maharashtra.gov.in/",

      applicationUrl:
        "https://mahadbt.maharashtra.gov.in/",

      helpline:
        "022-61316429",
    },

    source: {
      name:
        "MahaDBT Farmer Portal / Department of Agriculture",

      url:
        "https://mahadbt.maharashtra.gov.in/",
    },

    lastVerified: new Date("2026-09-07"),

    isActive: true,
  },


  // =====================================================
  // 15. BHAUSAHEB FUNDKAR PHALBAAG LAGVAD YOJANA
  // =====================================================

  {
    name:
      "Bhausaheb Fundkar Phalbaag Lagvad Yojana",

    shortName: "BFPLY",

    description:
      "A Maharashtra horticulture scheme supporting eligible farmers undertaking fruit orchard plantation under the applicable state guidelines.",

    level: "state",

    state: "Maharashtra",

    category: "horticulture",

    benefits: {
      description:
        "Financial assistance for eligible fruit orchard plantation components as per Maharashtra Agriculture Department guidelines.",

      benefitType: "subsidy",

      amount: null,

      amountUnit: "INR",
    },

    eligibility: {
      farmerTypes: [
        "farmer",
        "landholding_farmer_family",
        "small_farmer",
        "marginal_farmer",
      ],

      landHolding: {
        min: null,
        max: null,
        unit: "acre",
      },

      crops: [
        "fruit_crops",
        "horticulture_crops",
      ],

      states: [
        "Maharashtra",
      ],

      seasons: [],

      conditions: [
        "Applicant must satisfy the applicable orchard plantation requirements.",
        "Eligible fruit crops and assistance are determined under Maharashtra scheme guidelines.",
        "Land and plantation-related records may be required.",
      ],
    },

    documentsRequired: [
      "Aadhaar or farmer identification",
      "7/12 land record",
      "8-A land record where applicable",
      "Bank account details",
      "Required horticulture/orchard documents",
    ],

    application: {
      method: "online",

      officialUrl:
        "https://mahadbt.maharashtra.gov.in/",

      applicationUrl:
        "https://mahadbt.maharashtra.gov.in/",

      helpline:
        "022-49150800",
    },

    source: {
      name:
        "MahaDBT Farmer Portal / Maharashtra Agriculture Department",

      url:
        "https://mahadbt.maharashtra.gov.in/",
    },

    lastVerified: new Date("2026-09-07"),

    isActive: true,
  },


  // =====================================================
  // 16. RASHTRIYA KRUSHI VIKAS YOJANA - RAFTAAR
  // =====================================================

  {
    name:
      "Rashtriya Krushi Vikas Yojana - RAFTAAR",

    shortName: "RKVY-RAFTAAR",

    description:
      "A national agriculture development programme supporting eligible agriculture and allied-sector interventions through state-level planning and implementation.",

    level: "central",

    state: null,

    category: "subsidy",

    benefits: {
      description:
        "Support for approved agriculture and allied-sector interventions under applicable state and programme guidelines.",

      benefitType: "subsidy",

      amount: null,

      amountUnit: "INR",
    },

    eligibility: {
      farmerTypes: [
        "farmer",
        "landholding_farmer_family",
        "small_farmer",
        "marginal_farmer",
        "farmer_group",
        "fpo",
        "cooperative",
      ],

      landHolding: {
        min: null,
        max: null,
        unit: "acre",
      },

      crops: [],

      states: [
        "Participating States and Union Territories",
      ],

      seasons: [],

      conditions: [
        "Eligibility depends on the approved project or component.",
        "Implementation is carried out through applicable state-level planning.",
        "Benefits are subject to programme and component guidelines.",
      ],
    },

    documentsRequired: [
      "Farmer identification document",
      "Land or farm details where applicable",
      "Bank account details",
      "Component-specific documents",
    ],

    application: {
      method: "online",

      officialUrl:
        "https://mahadbt.maharashtra.gov.in/",

      applicationUrl:
        "https://mahadbt.maharashtra.gov.in/",

      helpline:
        "022-49150800",
    },

    source: {
      name:
        "MahaDBT Farmer Portal / Department of Agriculture",

      url:
        "https://mahadbt.maharashtra.gov.in/",
    },

    lastVerified: new Date("2026-09-07"),

    isActive: true,
  },


  // =====================================================
  // 17. CHIEF MINISTER SUSTAINABLE AGRICULTURE
  //     IRRIGATION SCHEME
  // =====================================================

  {
    name:
      "Chief Minister Sustainable Agriculture Irrigation Scheme",

    shortName: "CMSAIS",

    description:
      "A Maharashtra agriculture initiative supporting eligible irrigation and water-management components for sustainable agriculture.",

    level: "state",

    state: "Maharashtra",

    category: "irrigation",

    benefits: {
      description:
        "Financial assistance for eligible irrigation and water-management components under applicable Maharashtra government guidelines.",

      benefitType: "subsidy",

      amount: null,

      amountUnit: "INR",
    },

    eligibility: {
      farmerTypes: [
        "farmer",
        "landholding_farmer_family",
        "small_farmer",
        "marginal_farmer",
      ],

      landHolding: {
        min: null,
        max: null,
        unit: "acre",
      },

      crops: [
        "field_crops",
        "horticulture_crops",
      ],

      states: [
        "Maharashtra",
      ],

      seasons: [],

      conditions: [
        "Eligibility depends on the selected irrigation component.",
        "Applicable assistance is subject to Maharashtra implementation guidelines.",
        "Required land and irrigation-related documents must be provided.",
      ],
    },

    documentsRequired: [
      "Aadhaar or farmer identification",
      "Land records",
      "Bank account details",
      "Irrigation/component-specific documents",
    ],

    application: {
      method: "online",

      officialUrl:
        "https://mahadbt.maharashtra.gov.in/",

      applicationUrl:
        "https://mahadbt.maharashtra.gov.in/",

      helpline:
        "022-49150800",
    },

    source: {
      name:
        "MahaDBT Farmer Portal / Maharashtra Agriculture Department",

      url:
        "https://mahadbt.maharashtra.gov.in/",
    },

    lastVerified: new Date("2026-09-07"),

    isActive: true,
  },


    // =====================================================
  // 18. DR. BABASAHEB AMBEDKAR KRUSHI SWAVALAMBAN YOJANA
  // =====================================================

  {
    name:
      "Dr. Babasaheb Ambedkar Krushi Swavalamban Yojana",

    shortName: "DBAKSY",

    description:
      "A Maharashtra agriculture scheme providing irrigation and farm infrastructure support to eligible Scheduled Caste and Neo-Buddhist farmers.",

    level: "state",

    state: "Maharashtra",

    category: "irrigation",

    benefits: {
      description:
        "Eligible components may include new irrigation well, old well repair, farm pond lining, in-well boring, pumpset, electricity connection and micro-irrigation support as per applicable Maharashtra guidelines.",

      benefitType: "subsidy",

      amount: null,

      amountUnit: "INR",
    },

    eligibility: {
      farmerTypes: [
        "farmer",
        "landholding_farmer_family",
        "small_farmer",
        "marginal_farmer",
      ],

      socialCategories: [
        "sc",
      ],

      landHolding: {
        min: 0.20,
        max: 6,
        unit: "hectare",
      },

      crops: [],

      states: [
        "Maharashtra",
      ],

      seasons: [],

      conditions: [
        "Applicant must belong to the Scheduled Caste category.",
        "Neo-Buddhist farmers are also covered under the scheme.",
        "Annual family income eligibility limit is applicable as per current scheme guidelines.",
        "Land holding should generally be between 0.20 hectare and 6 hectares.",
        "For a new irrigation well, applicable minimum land requirements may apply.",
        "Eligible components and assistance are subject to Maharashtra government guidelines.",
      ],
    },

    documentsRequired: [
      "Aadhaar or farmer identification",
      "Caste certificate",
      "7/12 land record",
      "8-A land record",
      "Bank account details",
      "Income certificate where applicable",
      "Component-specific documents",
    ],

    application: {
      method: "online",

      officialUrl:
        "https://mahadbt.maharashtra.gov.in/",

      applicationUrl:
        "https://mahadbt.maharashtra.gov.in/",

      helpline:
        "022-49150800",
    },

    source: {
      name:
        "MahaDBT Farmer Portal / Maharashtra Agriculture Department",

      url:
        "https://mahadbt.maharashtra.gov.in/",
    },

    lastVerified: new Date("2026-09-07"),

    isActive: true,
  },


  // =====================================================
  // 19. BIRSA MUNDA KRISHI KRANTI YOJANA
  // =====================================================

  {
    name:
      "Birsa Munda Krishi Kranti Yojana",

    shortName: "BMKKY",

    description:
      "A Maharashtra agriculture scheme providing irrigation and farm infrastructure support to eligible Scheduled Tribe farmers.",

    level: "state",

    state: "Maharashtra",

    category: "irrigation",

    benefits: {
      description:
        "Eligible components may include new irrigation well, old well repair, farm pond lining, in-well boring, pumpset, electricity connection, HDPE/PVC pipe, micro-irrigation and other approved components.",

      benefitType: "subsidy",

      amount: null,

      amountUnit: "INR",
    },

    eligibility: {
      farmerTypes: [
        "farmer",
        "landholding_farmer_family",
        "small_farmer",
        "marginal_farmer",
      ],

      socialCategories: [
        "st",
      ],

      landHolding: {
        min: 0.20,
        max: 6,
        unit: "hectare",
      },

      crops: [],

      states: [
        "Maharashtra",
      ],

      seasons: [],

      conditions: [
        "Applicant must belong to the Scheduled Tribe category.",
        "The scheme is implemented for eligible ST tribal farmers.",
        "Annual family income eligibility limit is applicable as per current scheme guidelines.",
        "Land holding should generally be between 0.20 hectare and 6 hectares.",
        "For a new irrigation well, applicable minimum land requirements may apply.",
        "Eligible components and assistance are subject to Maharashtra government guidelines.",
      ],
    },

    documentsRequired: [
      "Aadhaar or farmer identification",
      "Tribal/ST certificate",
      "7/12 land record",
      "8-A land record",
      "Bank account details",
      "Income certificate where applicable",
      "Component-specific documents",
    ],

    application: {
      method: "online",

      officialUrl:
        "https://mahadbt.maharashtra.gov.in/",

      applicationUrl:
        "https://mahadbt.maharashtra.gov.in/",

      helpline:
        "022-49150800",
    },

    source: {
      name:
        "MahaDBT Farmer Portal / Maharashtra Agriculture Department",

      url:
        "https://mahadbt.maharashtra.gov.in/",
    },

    lastVerified: new Date("2026-09-07"),

    isActive: true,
  },


    // =====================================================
  // 20. CM SUSTAINABLE AGRICULTURE IRRIGATION
  //     - INDIVIDUAL FARM POND
  // =====================================================

  {
    name:
      "Chief Minister Sustainable Agriculture Irrigation Scheme - Individual Farm Pond",

    shortName:
      "CMSAIS - Individual Farm Pond",

    description:
      "A Maharashtra government component that provides financial assistance to individual farmers for construction of farm ponds for storing water and supporting protective irrigation.",

    level: "state",

    state: "Maharashtra",

    category: "irrigation",

    benefits: {
      description:
        "Subsidy of approximately ₹14,433 to ₹75,000 depending on the size of the farm pond and applicable government guidelines.",

      benefitType: "subsidy",

      amount: null,

      amountUnit: "INR",
    },

    eligibility: {
      farmerTypes: [
        "farmer",
        "landholding_farmer_family",
        "small_farmer",
        "marginal_farmer",
        "tenant_farmer",
        "sharecropper",
      ],

      landHolding: {
        min: 0.20,
        max: null,
        unit: "hectare",
      },

      crops: [],

      states: [
        "Maharashtra",
      ],

      seasons: [],

      conditions: [
        "Minimum land requirement is 0.20 hectare in Konkan region.",
        "Minimum land requirement is 0.40 hectare in the rest of Maharashtra.",
        "Land must be technically suitable for construction of a farm pond.",
        "Natural runoff or another suitable water source should be available according to the applicable pond design.",
        "Farmer should not have already received farm pond/community tank subsidy under another government scheme for the same purpose.",
        "Application is made through the MahaDBT farmer portal.",
      ],
    },

    documentsRequired: [
      "Aadhaar",
      "7/12 land record",
      "8-A land record",
      "Bank account/passbook details",
    ],

    application: {
      method: "online",

      officialUrl:
        "https://mahadbt.maharashtra.gov.in/",

      applicationUrl:
        "https://mahadbt.maharashtra.gov.in/",

      helpline:
        "022-61316429",
    },

    source: {
      name:
        "Maharashtra Agriculture Department / MahaDBT",

      url:
        "https://mahadbt.maharashtra.gov.in/",
    },

    lastVerified:
      new Date("2026-09-07"),

    isActive: true,
  },


  // =====================================================
  // 21. RKVY PLASTIC LINING TO FARM POND
  // =====================================================

  {
    name:
      "RKVY Plastic Lining to Farm Pond",

    shortName:
      "RKVY - Plastic Lining to Farm Pond",

    description:
      "A Maharashtra agriculture scheme component supporting plastic lining of eligible farm ponds to improve water retention and irrigation utility.",

    level: "state",

    state: "Maharashtra",

    category: "irrigation",

    benefits: {
      description:
        "Financial assistance for eligible plastic lining work for farm ponds, subject to applicable RKVY and Maharashtra Agriculture Department guidelines.",

      benefitType: "subsidy",

      amount: null,

      amountUnit: "INR",
    },

    eligibility: {
      farmerTypes: [
        "farmer",
        "landholding_farmer_family",
        "small_farmer",
        "marginal_farmer",
        "tenant_farmer",
        "sharecropper",
      ],

      landHolding: {
        min: null,
        max: null,
        unit: "hectare",
      },

      crops: [],

      states: [
        "Maharashtra",
      ],

      seasons: [],

      conditions: [
        "Farm pond must satisfy the applicable technical requirements.",
        "Plastic lining assistance is subject to applicable RKVY and Maharashtra Agriculture Department guidelines.",
        "Component availability and subsidy limits may vary according to the approved scheme component and financial year.",
        "Application and selection are subject to the applicable MahaDBT process.",
      ],
    },

    documentsRequired: [
      "Aadhaar",
      "Land records",
      "Bank account/passbook details",
      "Farm pond related documents where applicable",
    ],

    application: {
      method: "online",

      officialUrl:
        "https://mahadbt.maharashtra.gov.in/",

      applicationUrl:
        "https://mahadbt.maharashtra.gov.in/",

      helpline:
        "022-61316429",
    },

    source: {
      name:
        "Maharashtra Agriculture Department / MahaDBT",

      url:
        "https://mahadbt.maharashtra.gov.in/",
    },

    lastVerified:
      new Date("2026-09-07"),

    isActive: true,
  },


  // =====================================================
  // 22. DR. SHYAMPRASAD MUKHERJEE JAN-VAN VIKAS
  // =====================================================

  {
    name:
      "Dr. Shyamprasad Mukherjee Jan-Van Vikas Scheme",

    shortName:
      "Jan-Van Vikas",

    description:
      "A Maharashtra government scheme promoting sustainable development of villages around protected forest areas, complementary livelihood activities and measures to reduce human-wildlife conflict, including eligible farm protection activities.",

    level: "state",

    state: "Maharashtra",

    category: "other",

    benefits: {
      description:
        "Support for eligible village development, livelihood and crop-protection activities under the applicable Jan-Van Vikas scheme guidelines.",

      benefitType: "subsidy",

      amount: null,

      amountUnit: "INR",
    },

    eligibility: {
      farmerTypes: [
        "farmer",
        "landholding_farmer_family",
        "small_farmer",
        "marginal_farmer",
      ],

      landHolding: {
        min: null,
        max: null,
        unit: "hectare",
      },

      crops: [],

      states: [
        "Maharashtra",
      ],

      seasons: [],

      conditions: [
        "Applicant must fall within the geographical and beneficiary conditions prescribed under the scheme.",
        "Eligible villages and beneficiaries are associated with the applicable protected forest or wildlife-area development framework.",
        "Activities are subject to Forest Department and scheme-specific approval.",
        "Solar fencing and other crop-protection assistance may be available under applicable components.",
        "Required land and identity documents must be submitted.",
      ],
    },

    documentsRequired: [
      "Aadhaar",
      "7/12 land record",
      "Bank account/passbook details",
    ],

    application: {
      method: "online",

      officialUrl:
        "https://mahadbt.maharashtra.gov.in/",

      applicationUrl:
        "https://mahadbt.maharashtra.gov.in/",

      helpline:
        "022-61316429",
    },

    source: {
      name:
        "Maharashtra Agriculture Department / MahaDBT",

      url:
        "https://mahadbt.maharashtra.gov.in/",
    },

    lastVerified:
      new Date("2026-09-07"),

    isActive: true,
  },


    // =====================================================
  // 23. NATIONAL MISSION ON NATURAL FARMING
  // =====================================================

  {
    name: "National Mission on Natural Farming",
    shortName: "NMNF",

    description:
      "A Centrally Sponsored Scheme promoting chemical-free natural farming practices, local bio-inputs, sustainable agriculture and farmer transition towards natural farming.",

    level: "central",

    state: null,

    category: "organic_farming",

    benefits: {
      description:
        "Support for adoption of natural farming practices, farmer training, bio-input preparation and development of natural farming clusters as per scheme guidelines.",
      benefitType: "training",
      amount: null,
      amountUnit: "INR",
    },

    eligibility: {
      farmerTypes: [
        "farmer",
        "small_farmer",
        "marginal_farmer",
        "landholding_farmer_family",
        "sharecropper",
        "tenant_farmer",
        "farmer_group",
        "fpo",
      ],

      landHolding: {
        min: null,
        max: null,
        unit: "acre",
      },

      crops: [],

      states: [
        "All States and Union Territories",
      ],

      seasons: [],

      conditions: [
        "Farmer must participate in eligible natural farming activities",
        "Implementation is subject to state and scheme guidelines",
        "Support may include training, handholding and natural farming inputs",
      ],
    },

    documentsRequired: [
      "Aadhaar",
      "Land/farm details where applicable",
      "Bank account details",
      "Farmer registration details",
    ],

    application: {
      method: "both",

      officialUrl:
        "https://agriwelfare.gov.in/",

      applicationUrl:
        "https://agriwelfare.gov.in/",

      helpline: "",
    },

    source: {
      name:
        "Department of Agriculture & Farmers Welfare, Government of India",

      url:
        "https://www.pib.gov.in/Pressreleaseshare.aspx?PRID=2087003",
    },

    lastVerified: new Date("2026-09-09"),

    isActive: true,
  },


  // =====================================================
  // 24. NATIONAL MISSION ON EDIBLE OILS - OILSEEDS
  // =====================================================

  {
    name:
      "National Mission on Edible Oils - Oilseeds",

    shortName:
      "NMEO-OILSEEDS",

    description:
      "A national mission to increase domestic oilseed production, improve productivity, strengthen seed availability and develop oilseed value chains.",

    level: "central",

    state: null,

    category: "seeds",

    benefits: {
      description:
        "Support for quality seed availability, improved oilseed production, value chain development, training and post-harvest infrastructure under scheme guidelines.",

      benefitType: "subsidy",

      amount: null,

      amountUnit: "INR",
    },

    eligibility: {
      farmerTypes: [
        "farmer",
        "small_farmer",
        "marginal_farmer",
        "landholding_farmer_family",
        "sharecropper",
        "tenant_farmer",
        "farmer_group",
        "fpo",
        "cooperative",
      ],

      landHolding: {
        min: null,
        max: null,
        unit: "acre",
      },

      crops: [
        "soybean",
        "groundnut",
        "rapeseed",
        "mustard",
        "sunflower",
        "sesamum",
        "cottonseed",
        "rice bran",
      ],

      states: [
        "All States and Union Territories",
      ],

      seasons: [],

      conditions: [
        "Crop must fall under eligible oilseed/value-chain activities",
        "Support is implemented through approved clusters and agencies",
        "Quality seed and technology support is subject to scheme guidelines",
      ],
    },

    documentsRequired: [
      "Aadhaar",
      "Land/farm details",
      "Bank account details",
      "Farmer registration details",
    ],

    application: {
      method: "both",

      officialUrl:
        "https://agriwelfare.gov.in/",

      applicationUrl:
        "https://agriwelfare.gov.in/",

      helpline: "",
    },

    source: {
      name:
        "Ministry of Agriculture & Farmers Welfare, Government of India",

      url:
        "https://www.pib.gov.in/Pressreleaseshare.aspx?PRID=2061647",
    },

    lastVerified: new Date("2026-09-09"),

    isActive: true,
  },


  // =====================================================
  // 25. MISSION FOR AATMANIRBHARTA IN PULSES
  // =====================================================

  {
    name:
      "Mission for Aatmanirbharta in Pulses",

    shortName:
      "PULSES-AATMANIRBHARTA",

    description:
      "A Centrally Sponsored Mission to increase domestic pulses production, improve access to climate-resilient seeds, expand pulse cultivation and strengthen post-harvest management.",

    level: "central",

    state: null,

    category: "seeds",

    benefits: {
      description:
        "Support for quality and climate-resilient pulse seeds, seed kits, cultivation expansion, post-harvest infrastructure and assured procurement of selected pulses under scheme guidelines.",

      benefitType: "subsidy",

      amount: null,

      amountUnit: "INR",
    },

    eligibility: {
      farmerTypes: [
        "farmer",
        "small_farmer",
        "marginal_farmer",
        "landholding_farmer_family",
        "sharecropper",
        "tenant_farmer",
        "farmer_group",
        "fpo",
        "cooperative",
      ],

      landHolding: {
        min: null,
        max: null,
        unit: "acre",
      },

      crops: [
        "tur",
        "pigeon pea",
        "arhar",
        "urad",
        "black gram",
        "masoor",
        "lentil",
        "chickpea",
      ],

      states: [
        "All States and Union Territories",
      ],

      seasons: [],

      conditions: [
        "Crop must be an eligible pulse crop",
        "Seed and procurement support is subject to mission guidelines",
        "Assured procurement provisions specifically cover Tur, Urad and Masoor under applicable arrangements",
      ],
    },

    documentsRequired: [
      "Aadhaar",
      "Land/farm details",
      "Bank account details",
      "Farmer registration details",
    ],

    application: {
      method: "both",

      officialUrl:
        "https://agriwelfare.gov.in/",

      applicationUrl:
        "https://agriwelfare.gov.in/",

      helpline: "",
    },

    source: {
      name:
        "Ministry of Agriculture & Farmers Welfare, Government of India",

      url:
        "https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2173547",
    },

    lastVerified: new Date("2026-09-09"),

    isActive: true,
  },


  // =====================================================
  // 26. NATIONAL BEEKEEPING & HONEY MISSION
  // =====================================================

  {
    name:
      "National Beekeeping and Honey Mission",

    shortName:
      "NBHM",

    description:
      "A Central Sector Scheme promoting scientific beekeeping, honey production, beehive products, pollination, infrastructure, skill development and rural livelihoods.",

    level: "central",

    state: null,

    category: "livestock",

    benefits: {
      description:
        "Support for scientific beekeeping, training, post-harvest management, honey testing, infrastructure and technology development through approved projects.",

      benefitType: "training",

      amount: null,

      amountUnit: "INR",
    },

    eligibility: {
      farmerTypes: [
        "farmer",
        "small_farmer",
        "marginal_farmer",
        "farmer_group",
        "fpo",
        "cooperative",
        "entrepreneur",
        "startup",
      ],

      landHolding: {
        min: null,
        max: null,
        unit: "acre",
      },

      crops: [],

      states: [
        "All States and Union Territories",
      ],

      seasons: [],

      conditions: [
        "Support is provided through eligible implementing agencies and approved projects",
        "Activities may include scientific beekeeping, post-harvest management and technology development",
        "Training and infrastructure support is subject to scheme guidelines",
      ],
    },

    documentsRequired: [
      "Identity proof",
      "Bank account details",
      "Beekeeping/project details where applicable",
      "Registration details where applicable",
    ],

    application: {
      method: "both",

      officialUrl:
        "https://nbb.gov.in/",

      applicationUrl:
        "https://nbb.gov.in/",

      helpline: "",
    },

    source: {
      name:
        "National Bee Board, Ministry of Agriculture & Farmers Welfare",

      url:
        "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2296203",
    },

    lastVerified: new Date("2026-09-09"),

    isActive: true,
  },


  // =====================================================
  // 27. FORMATION AND PROMOTION OF FPOS
  // =====================================================

  {
    name:
      "Formation and Promotion of 10,000 Farmer Producer Organizations",

    shortName:
      "FPO-10000",

    description:
      "A central scheme supporting formation and promotion of Farmer Producer Organizations to improve collective production, input procurement, processing, value addition and market access.",

    level: "central",

    state: null,

    category: "market_support",

    benefits: {
      description:
        "Financial, institutional, capacity-building and market support for eligible Farmer Producer Organizations and their farmer members.",

      benefitType: "service",

      amount: null,

      amountUnit: "INR",
    },

    eligibility: {
      farmerTypes: [
        "farmer",
        "farmer_group",
        "fpo",
        "cooperative",
      ],

      landHolding: {
        min: null,
        max: null,
        unit: "acre",
      },

      crops: [],

      states: [
        "All States and Union Territories",
      ],

      seasons: [],

      conditions: [
        "Formation and promotion is carried out through eligible implementing agencies",
        "FPO must satisfy applicable registration and operational requirements",
        "Support includes capacity building and market linkage activities",
      ],
    },

    documentsRequired: [
      "FPO registration documents",
      "Member details",
      "Bank account details",
      "Organization/project documents",
    ],

    application: {
      method: "both",

      officialUrl:
        "https://sfacindia.com/",

      applicationUrl:
        "https://sfacindia.com/",

      helpline: "",
    },

    source: {
      name:
        "Small Farmers' Agri-Business Consortium, Government of India",

      url:
        "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2002012",
    },

    lastVerified: new Date("2026-09-09"),

    isActive: true,
  },


  // =====================================================
  // 28. NAMO DRONE DIDI
  // =====================================================

  {
    name:
      "Namo Drone Didi",

    shortName:
      "NAMO-DRONE-DIDI",

    description:
      "A Central Sector Scheme providing selected Women Self Help Groups with agricultural drones and training to provide drone-based agricultural services to farmers.",

    level: "central",

    state: null,

    category: "farm_equipment",

    benefits: {
      description:
        "Central financial assistance for eligible Women Self Help Groups for purchase of drone packages and training for drone-based agricultural services.",

      benefitType: "equipment",

      amount: 800000,

      amountUnit: "INR maximum assistance",
    },

    eligibility: {
      farmerTypes: [
        "farmer_group",
        "fpo",
        "other",
      ],

      landHolding: {
        min: null,
        max: null,
        unit: "acre",
      },

      crops: [],

      states: [
        "All States and Union Territories",
      ],

      seasons: [],

      conditions: [
        "Target beneficiaries are selected Women Self Help Groups",
        "Drone package includes agricultural spraying equipment",
        "Selected SHG members receive prescribed drone pilot/assistant training",
        "Agricultural drone services are provided to farmers",
      ],
    },

    documentsRequired: [
      "SHG registration documents",
      "Bank account details",
      "Member identity documents",
      "Documents required by implementing agency",
    ],

    application: {
      method: "both",

      officialUrl:
        "https://agriwelfare.gov.in/",

      applicationUrl:
        "https://agriwelfare.gov.in/",

      helpline: "",
    },

    source: {
      name:
        "Ministry of Agriculture & Farmers Welfare, Government of India",

      url:
        "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2244648",
    },

    lastVerified: new Date("2026-09-09"),

    isActive: true,
  },


  // =====================================================
  // 29. CREDIT GUARANTEE SCHEME FOR e-NWR
  // =====================================================

  {
    name:
      "Credit Guarantee Scheme for e-NWR Based Pledge Financing",

    shortName:
      "CGS-NPF",

    description:
      "A Central Sector Scheme supporting post-harvest financing for farmers against electronic Negotiable Warehouse Receipts issued for commodities stored in accredited warehouses.",

    level: "central",

    state: null,

    category: "agriculture_credit",

    benefits: {
      description:
        "Credit guarantee support for eligible pledge loans against e-NWRs, helping farmers access post-harvest finance and reduce distress selling.",

      benefitType: "loan",

      amount: 10000000000,

      amountUnit: "INR scheme corpus",
    },

    eligibility: {
      farmerTypes: [
        "farmer",
        "small_farmer",
        "marginal_farmer",
        "landholding_farmer_family",
        "sharecropper",
        "tenant_farmer",
      ],

      socialCategories: [
        "general",
        "sc",
        "st",
        "obc",
        "other",
      ],

      landHolding: {
        min: null,
        max: null,
        unit: "acre",
      },

      crops: [],

      states: [
        "All States and Union Territories",
      ],

      seasons: [],

      conditions: [
        "Agricultural or horticultural commodities must be stored in eligible accredited warehouses",
        "Financing must be against eligible electronic Negotiable Warehouse Receipts",
        "Loan and guarantee eligibility is subject to applicable scheme and lender guidelines",
        "The scheme gives special focus to small and marginal farmers and other specified farmer groups",
      ],
    },

    documentsRequired: [
      "Aadhaar/identity proof",
      "e-NWR",
      "Warehouse receipt details",
      "Bank/loan documents",
      "Commodity and storage documents",
    ],

    application: {
      method: "online",

      officialUrl:
        "https://wdra.gov.in/",

      applicationUrl:
        "https://wdra.gov.in/",

      helpline: "",
    },

    source: {
      name:
        "Department of Food and Public Distribution, Government of India",

      url:
        "https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=2085018",
    },

    lastVerified: new Date("2026-09-09"),

    isActive: true,
  },


  // =====================================================
  // 30. AGRISURE
  // =====================================================

  {
    name:
      "AgriSURE - Agri Fund for Start Ups and Rural Enterprises",

    shortName:
      "AGRISURE",

    description:
      "A dedicated fund supporting innovative agri and rural enterprises, startups and technology-driven solutions across the agriculture value chain.",

    level: "central",

    state: null,

    category: "other",

    benefits: {
      description:
        "Investment and financial support for eligible agriculture and rural startups and enterprises through the AgriSURE fund mechanisms.",

      benefitType: "loan",

      amount: null,

      amountUnit: "INR",
    },

    eligibility: {
      farmerTypes: [
        "entrepreneur",
        "startup",
        "fpo",
        "farmer_group",
        "other",
      ],

      landHolding: {
        min: null,
        max: null,
        unit: "acre",
      },

      crops: [],

      states: [
        "All States and Union Territories",
      ],

      seasons: [],

      conditions: [
        "Applicant must satisfy the applicable startup or enterprise criteria",
        "Project must be related to agriculture or rural enterprise activities",
        "Funding is subject to fund and investment guidelines",
      ],
    },

    documentsRequired: [
      "Business/project plan",
      "Registration documents",
      "Identity documents",
      "Financial/project documents",
      "Bank account details",
    ],

    application: {
      method: "online",

      officialUrl:
        "https://agriwelfare.gov.in/",

      applicationUrl:
        "https://agriwelfare.gov.in/",

      helpline: "",
    },

    source: {
      name:
        "Ministry of Agriculture & Farmers Welfare, Government of India",

      url:
        "https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=153592",
    },

    lastVerified: new Date("2026-09-09"),

    isActive: true,
  },

];


// =====================================================
// SEED FUNCTION
// =====================================================

const seedGovernmentSchemes = async () => {
  try {
    await connectDB();

    console.log("Connected to MongoDB");

    let inserted = 0;
    let updated = 0;

    for (const scheme of schemes) {
      const existing = await GovernmentScheme.findOne({
        shortName: scheme.shortName,
      });

      if (existing) {
        await GovernmentScheme.updateOne(
          { _id: existing._id },
          scheme,
        );

        updated++;

        console.log(
          `Updated: ${scheme.shortName}`,
        );
      } else {
        await GovernmentScheme.create(scheme);

        inserted++;

        console.log(
          `Inserted: ${scheme.shortName}`,
        );
      }
    }

    console.log("\n=================================");
    console.log("Government Scheme Seed Complete");
    console.log("=================================");
    console.log(`Inserted: ${inserted}`);
    console.log(`Updated : ${updated}`);
    console.log(`Total   : ${schemes.length}`);

    await mongoose.connection.close();

    console.log("MongoDB connection closed");

    process.exit(0);
  } catch (error) {
    console.error(
      "Government scheme seed failed:",
      error.message,
    );

    try {
      await mongoose.connection.close();
    } catch (closeError) {
      console.error(
        "Failed to close MongoDB connection:",
        closeError.message,
      );
    }

    process.exit(1);
  }
};


seedGovernmentSchemes();