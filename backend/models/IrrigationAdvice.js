const mongoose = require("mongoose");

const irrigationAdviceSchema = new mongoose.Schema(
  {
    // -------------------------
    // Crop
    // -------------------------

    crop: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Crop",
      required: true,
    },

    // -------------------------
    // Suitable Conditions
    // -------------------------

    suitableSoils: {
      type: [String],
      default: [],
    },

    suitableWaterAvailability: {
      type: [String],
      enum: [
        "very_low",
        "low",
        "medium",
        "high",
        "very_high",
      ],
      default: [],
    },

    suitableSeasons: {
      type: [String],
      default: [],
    },

    // -------------------------
    // Irrigation Requirement
    // -------------------------

    waterRequirement: {
      type: String,
      enum: [
        "very_low",
        "low",
        "medium",
        "high",
        "very_high",
      ],
      required: true,
    },

    // -------------------------
    // Irrigation Schedule
    // -------------------------

    frequency: {
      value: {
        type: Number,
        default: null,
      },

      unit: {
        type: String,
        enum: [
          "days",
          "week",
          "weeks",
        ],
        default: "days",
      },
    },

    waterAmount: {
      value: {
        type: Number,
        default: null,
      },

      unit: {
        type: String,
        enum: [
          "litre/plant",
          "litre/m2",
          "mm",
          "litre/acre",
          "m3/acre",
        ],
        default: "mm",
      },
    },

    // -------------------------
    // Growth Stage
    // -------------------------

    growthStages: [
      {
        stage: {
          type: String,
          required: true,
          trim: true,
        },

        irrigation: {
          type: String,
          required: true,
          trim: true,
        },

        priority: {
          type: String,
          enum: [
            "low",
            "medium",
            "high",
            "critical",
          ],
          default: "medium",
        },
      },
    ],

    // -------------------------
    // Irrigation Method
    // -------------------------

    recommendedMethods: {
      type: [String],
      default: [],
    },

    // -------------------------
    // Timing
    // -------------------------

    bestTime: {
      type: String,
      default: "",
    },

    // -------------------------
    // Precautions
    // -------------------------

    precautions: {
      type: [String],
      default: [],
    },

    // -------------------------
    // Advisory Information
    // -------------------------

    description: {
      type: String,
      default: "",
    },

    // -------------------------
    // System
    // -------------------------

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
  "IrrigationAdvice",
  irrigationAdviceSchema,
);