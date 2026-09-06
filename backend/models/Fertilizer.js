const mongoose = require("mongoose");

const fertilizerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    type: {
      type: String,
      enum: [
        "organic",
        "chemical",
        "bio",
        "micronutrient",
      ],
      required: true,
    },

    nutrients: {
      nitrogen: {
        type: Number,
        default: 0,
      },

      phosphorus: {
        type: Number,
        default: 0,
      },

      potassium: {
        type: Number,
        default: 0,
      },
    },

    suitableCrops: [
      {
        type: String,
        trim: true,
      },
    ],

    suitableSoils: [
      {
        type: String,
        trim: true,
      },
    ],

    applicationMethod: {
      type: String,
      trim: true,
    },

    applicationTiming: {
      type: String,
      trim: true,
    },

    recommendedDose: {
      value: {
        type: Number,
      },

      unit: {
        type: String,
      },
    },

    precautions: [
      {
        type: String,
        trim: true,
      },
    ],

    description: {
      type: String,
      trim: true,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model(
  "Fertilizer",
  fertilizerSchema,
);