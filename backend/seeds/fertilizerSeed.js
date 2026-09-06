const mongoose = require("mongoose");
require("dotenv").config();

const dns = require("dns");

dns.setServers([
    "8.8.8.8",
    "1.1.1.1"
]);
const Fertilizer = require("../models/Fertilizer");

// अपने existing MongoDB URI के अनुसार इसे रखो
const MONGO_URI = process.env.MONGODB_URI;

const fertilizers = [
  {
    name: "Urea",
    type: "chemical",

    nutrients: {
      nitrogen: 46,
      phosphorus: 0,
      potassium: 0,
    },

    suitableCrops: [
      "Sorghum",
      "Soybean",
      "Wheat",
      "Rice",
      "Maize",
      "Cotton",
    ],

    suitableSoils: [
      "black",
      "deep_black",
      "medium",
      "alluvial",
    ],

    applicationMethod:
      "Apply in split doses near the crop root zone.",

    applicationTiming:
      "Apply during active vegetative growth.",

    recommendedDose: {
      value: 45,
      unit: "kg/acre",
    },

    precautions: [
      "Do not place directly with the seed.",
      "Avoid excessive application.",
      "Irrigate after application when required.",
    ],

    description:
      "A nitrogen-rich fertilizer used to promote vegetative growth.",

    isActive: true,
  },

  {
    name: "DAP",
    type: "chemical",

    nutrients: {
      nitrogen: 18,
      phosphorus: 46,
      potassium: 0,
    },

    suitableCrops: [
      "Sorghum",
      "Soybean",
      "Wheat",
      "Rice",
      "Maize",
      "Cotton",
    ],

    suitableSoils: [
      "black",
      "deep_black",
      "medium",
      "alluvial",
    ],

    applicationMethod:
      "Apply near the root zone during basal application.",

    applicationTiming:
      "Prefer application at sowing or early crop stage.",

    recommendedDose: {
      value: 50,
      unit: "kg/acre",
    },

    precautions: [
      "Do not mix directly with alkaline materials.",
      "Maintain recommended dose.",
    ],

    description:
      "A phosphorus-rich fertilizer supplying nitrogen and phosphorus.",

    isActive: true,
  },

  {
    name: "MOP",
    type: "chemical",

    nutrients: {
      nitrogen: 0,
      phosphorus: 0,
      potassium: 60,
    },

    suitableCrops: [
      "Sorghum",
      "Wheat",
      "Rice",
      "Maize",
      "Cotton",
    ],

    suitableSoils: [
      "black",
      "deep_black",
      "medium",
      "alluvial",
    ],

    applicationMethod:
      "Apply to the soil near the root zone.",

    applicationTiming:
      "Apply according to crop potassium requirement.",

    recommendedDose: {
      value: 20,
      unit: "kg/acre",
    },

    precautions: [
      "Use only according to soil and crop requirement.",
      "Avoid unnecessary application.",
    ],

    description:
      "A potassium fertilizer used to improve crop strength and development.",

    isActive: true,
  },

  {
    name: "SSP",
    type: "chemical",

    nutrients: {
      nitrogen: 0,
      phosphorus: 16,
      potassium: 0,
    },

    suitableCrops: [
      "Sorghum",
      "Soybean",
      "Wheat",
      "Maize",
      "Cotton",
    ],

    suitableSoils: [
      "black",
      "deep_black",
      "medium",
      "alluvial",
    ],

    applicationMethod:
      "Apply as a basal fertilizer near the root zone.",

    applicationTiming:
      "Apply mainly during sowing.",

    recommendedDose: {
      value: 100,
      unit: "kg/acre",
    },

    precautions: [
      "Use according to soil test recommendations.",
      "Avoid excessive application.",
    ],

    description:
      "A phosphorus and sulphur supplying fertilizer.",

    isActive: true,
  },

  {
    name: "Vermicompost",
    type: "organic",

    nutrients: {
      nitrogen: 1.5,
      phosphorus: 0.8,
      potassium: 1.2,
    },

    suitableCrops: [
      "Sorghum",
      "Soybean",
      "Wheat",
      "Rice",
      "Maize",
      "Cotton",
      "Vegetables",
    ],

    suitableSoils: [
      "black",
      "deep_black",
      "medium",
      "alluvial",
      "red",
    ],

    applicationMethod:
      "Mix well with soil around the crop root zone.",

    applicationTiming:
      "Apply before sowing or during land preparation.",

    recommendedDose: {
      value: 1000,
      unit: "kg/acre",
    },

    precautions: [
      "Use well-decomposed vermicompost.",
      "Store in a dry and shaded place.",
    ],

    description:
      "An organic manure that improves soil structure and nutrient availability.",

    isActive: true,
  },
];


const seedFertilizers = async () => {
  try {
    await mongoose.connect(MONGO_URI);

    console.log("MongoDB connected");

    await Fertilizer.deleteMany({});

    await Fertilizer.insertMany(fertilizers);

    console.log(
      `${fertilizers.length} fertilizers inserted successfully`
    );

    await mongoose.disconnect();

    console.log("MongoDB disconnected");
  } catch (error) {
    console.error("Fertilizer seed error:", error);

    process.exit(1);
  }
};


seedFertilizers();