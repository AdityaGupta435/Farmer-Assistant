const mongoose = require("mongoose");
require("dotenv").config();

const dns = require("dns");

dns.setServers([
    "8.8.8.8",
    "1.1.1.1"
]);
const Crop = require("../models/Crop");
const IrrigationAdvice = require("../models/IrrigationAdvice");

const irrigationData = [
  {
    cropName: "Sorghum",

    suitableSoils: [
      "black",
      "deep_black",
      "medium",
    ],

    suitableWaterAvailability: [
      "very_low",
      "low",
      "medium",
    ],

    suitableSeasons: [
      "kharif",
      "rabi",
    ],

    waterRequirement: "low",

    frequency: {
      value: 10,
      unit: "days",
    },

    waterAmount: {
      value: 30,
      unit: "mm",
    },

    growthStages: [
      {
        stage: "Seedling establishment",
        irrigation:
          "Provide life-saving irrigation when rainfall is insufficient.",
        priority: "high",
      },
      {
        stage: "Flowering",
        irrigation:
          "Maintain adequate soil moisture during flowering.",
        priority: "critical",
      },
      {
        stage: "Grain filling",
        irrigation:
          "Irrigate when soil moisture becomes limiting.",
        priority: "high",
      },
    ],

    recommendedMethods: [
      "Furrow irrigation",
      "Drip irrigation",
      "Sprinkler irrigation",
    ],

    bestTime: "Early morning or evening.",

    precautions: [
      "Avoid waterlogging.",
      "Adjust irrigation according to rainfall and soil moisture.",
      "Do not irrigate unnecessarily during wet periods.",
    ],

    description:
      "Sorghum generally has a relatively low water requirement. Priority should be given to moisture availability during flowering and grain development.",
  },

  {
    cropName: "Soybean",

    suitableSoils: [
      "black",
      "deep_black",
      "medium",
      "alluvial",
    ],

    suitableWaterAvailability: [
      "low",
      "medium",
      "high",
    ],

    suitableSeasons: [
      "kharif",
    ],

    waterRequirement: "medium",

    frequency: {
      value: 10,
      unit: "days",
    },

    waterAmount: {
      value: 30,
      unit: "mm",
    },

    growthStages: [
      {
        stage: "Seedling",
        irrigation:
          "Provide life-saving irrigation during prolonged dry spells.",
        priority: "high",
      },
      {
        stage: "Flowering",
        irrigation:
          "Maintain adequate moisture because flowering is highly sensitive to water stress.",
        priority: "critical",
      },
      {
        stage: "Pod filling",
        irrigation:
          "Provide irrigation when moisture stress develops.",
        priority: "critical",
      },
    ],

    recommendedMethods: [
      "Sprinkler irrigation",
      "Furrow irrigation",
      "Drip irrigation",
    ],

    bestTime:
      "Early morning or evening; irrigate during prolonged dry spells.",

    precautions: [
      "Avoid standing water and uneven irrigation.",
      "Do not wait for severe soil cracking before life-saving irrigation.",
      "Reduce irrigation when adequate rainfall has occurred.",
    ],

    description:
      "Soybean is particularly sensitive to water stress during flowering and pod formation. Irrigation should be based on rainfall and available soil moisture.",
  },

  {
    cropName: "Wheat",

    suitableSoils: [
      "black",
      "deep_black",
      "medium",
      "alluvial",
    ],

    suitableWaterAvailability: [
      "medium",
      "high",
      "very_high",
    ],

    suitableSeasons: [
      "rabi",
    ],

    waterRequirement: "medium",

    frequency: {
      value: 15,
      unit: "days",
    },

    waterAmount: {
      value: 40,
      unit: "mm",
    },

    growthStages: [
      {
        stage: "Crown root initiation",
        irrigation:
          "Ensure adequate moisture around the crown root initiation stage.",
        priority: "critical",
      },
      {
        stage: "Tillering",
        irrigation:
          "Maintain suitable soil moisture for active tiller development.",
        priority: "high",
      },
      {
        stage: "Flowering / grain development",
        irrigation:
          "Avoid moisture stress during reproductive development.",
        priority: "critical",
      },
    ],

    recommendedMethods: [
      "Furrow irrigation",
      "Sprinkler irrigation",
      "Drip irrigation",
    ],

    bestTime: "Morning or evening.",

    precautions: [
      "Avoid excessive irrigation and waterlogging.",
      "Adjust frequency according to soil type and winter rainfall.",
      "Prioritize irrigation at critical growth stages.",
    ],

    description:
      "Wheat needs reliable moisture during critical growth stages. Irrigation frequency should be adjusted for soil, weather and available water.",
  },

  {
    cropName: "Rice",

    suitableSoils: [
      "alluvial",
      "black",
      "medium",
    ],

    suitableWaterAvailability: [
      "high",
      "very_high",
    ],

    suitableSeasons: [
      "kharif",
    ],

    waterRequirement: "very_high",

    frequency: {
      value: 5,
      unit: "days",
    },

    waterAmount: {
      value: 50,
      unit: "mm",
    },

    growthStages: [
      {
        stage: "Establishment",
        irrigation:
          "Maintain sufficient moisture for establishment without unnecessary deep standing water.",
        priority: "high",
      },
      {
        stage: "Tillering",
        irrigation:
          "Maintain adequate moisture and manage field water according to crop stage.",
        priority: "high",
      },
      {
        stage: "Panicle initiation",
        irrigation:
          "Avoid moisture stress during panicle initiation.",
        priority: "critical",
      },
      {
        stage: "Flowering",
        irrigation:
          "Maintain adequate water availability during flowering.",
        priority: "critical",
      },
    ],

    recommendedMethods: [
      "Furrow irrigation",
      "Sprinkler irrigation where suitable",
    ],

    bestTime:
      "Irrigate according to field water status and local rice water-management practice.",

    precautions: [
      "Avoid unnecessary continuous deep flooding.",
      "Provide drainage after excessive rainfall.",
      "Adjust irrigation to soil type, rainfall and field conditions.",
    ],

    description:
      "Rice has a high water requirement, but irrigation should still be managed according to crop stage, rainfall and field water conditions.",
  },

  {
    cropName: "Maize",

    suitableSoils: [
      "black",
      "deep_black",
      "medium",
      "alluvial",
    ],

    suitableWaterAvailability: [
      "medium",
      "high",
      "very_high",
    ],

    suitableSeasons: [
      "kharif",
      "rabi",
    ],

    waterRequirement: "high",

    frequency: {
      value: 7,
      unit: "days",
    },

    waterAmount: {
      value: 35,
      unit: "mm",
    },

    growthStages: [
      {
        stage: "Establishment",
        irrigation:
          "Maintain adequate moisture for uniform emergence and establishment.",
        priority: "high",
      },
      {
        stage: "Vegetative growth",
        irrigation:
          "Irrigate when available soil moisture becomes limiting.",
        priority: "high",
      },
      {
        stage: "Tasseling and silking",
        irrigation:
          "Avoid water stress during tasseling and silking.",
        priority: "critical",
      },
      {
        stage: "Grain filling",
        irrigation:
          "Maintain adequate moisture during grain development.",
        priority: "critical",
      },
    ],

    recommendedMethods: [
      "Furrow irrigation",
      "Drip irrigation",
      "Sprinkler irrigation",
    ],

    bestTime: "Early morning or evening.",

    precautions: [
      "Avoid waterlogging.",
      "Prioritize irrigation at water-sensitive growth stages.",
      "Adjust irrigation based on rainfall and soil moisture.",
    ],

    description:
      "Maize responds strongly to irrigation at water-sensitive growth stages, particularly around tasseling and silking.",
  },

  {
    cropName: "Cotton",

    suitableSoils: [
      "black",
      "deep_black",
      "medium",
      "alluvial",
    ],

    suitableWaterAvailability: [
      "medium",
      "high",
      "very_high",
    ],

    suitableSeasons: [
      "kharif",
    ],

    waterRequirement: "high",

    frequency: {
      value: 10,
      unit: "days",
    },

    waterAmount: {
      value: 40,
      unit: "mm",
    },

    growthStages: [
      {
        stage: "Establishment",
        irrigation:
          "Provide adequate moisture for establishment when rainfall is insufficient.",
        priority: "high",
      },
      {
        stage: "Square formation",
        irrigation:
          "Avoid severe water stress during square formation.",
        priority: "critical",
      },
      {
        stage: "Flowering",
        irrigation:
          "Maintain adequate soil moisture during flowering.",
        priority: "critical",
      },
      {
        stage: "Boll development",
        irrigation:
          "Avoid moisture stress during boll development.",
        priority: "critical",
      },
    ],

    recommendedMethods: [
      "Drip irrigation",
      "Furrow irrigation",
      "Sprinkler irrigation",
    ],

    bestTime: "Early morning or evening.",

    precautions: [
      "Avoid excessive irrigation and prolonged waterlogging.",
      "Use micro-irrigation where available for efficient water use.",
      "Adjust irrigation according to rainfall, soil and crop stage.",
    ],

    description:
      "Cotton requires careful irrigation management, with particular attention to water-sensitive stages such as flowering and boll development.",
  },
];


// ------------------------------------
// Seed Irrigation Advice
// ------------------------------------

const seedIrrigationAdvice = async () => {
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error(
        "MONGODB_URI is not defined in environment variables."
      );
    }

    await mongoose.connect(
      process.env.MONGODB_URI
    );

    console.log(
      "MongoDB connected."
    );

    for (const data of irrigationData) {

      const crop = await Crop.findOne({
        name: {
          $regex: new RegExp(
            `^${data.cropName}$`,
            "i"
          ),
        },
        isActive: true,
      });

      if (!crop) {
        console.warn(
          `Crop not found: ${data.cropName}`
        );

        continue;
      }

      const {
        cropName,
        ...adviceData
      } = data;

      await IrrigationAdvice.findOneAndUpdate(
        {
          crop: crop._id,
        },
        {
          $set: {
            crop: crop._id,
            ...adviceData,
            isActive: true,
          },
        },
        {
          upsert: true,
          new: true,
          setDefaultsOnInsert: true,
        }
      );

      console.log(
        `Irrigation advice seeded: ${crop.name}`
      );
    }

    console.log(
      "Irrigation advice seeding completed."
    );

  } catch (error) {

    console.error(
      "Irrigation seed error:",
      error
    );

    process.exitCode = 1;

  } finally {

    await mongoose.disconnect();

  }
};


seedIrrigationAdvice();