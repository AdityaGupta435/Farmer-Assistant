const mongoose = require("mongoose");

const pestSchema = new mongoose.Schema(
  {
    crop: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },

    pestName: {
      type: String,
      required: true,
      trim: true,
    },

    localName: {
      type: String,
      default: "",
      trim: true,
    },

    scientificName: {
      type: String,
      default: "",
      trim: true,
    },

    description: {
      type: String,
      default: "",
      trim: true,
    },

    identificationSymptoms: {
      type: [String],
      default: [],
    },

    damageSymptoms: {
      type: [String],
      default: [],
    },

    severity: {
      type: String,
      enum: ["low", "medium", "high", "critical"],
      default: "medium",
    },

    favorableConditions: {
      type: [String],
      default: [],
    },

    organicControl: {
      type: [String],
      default: [],
    },

    chemicalControl: {
      type: [String],
      default: [],
    },

    prevention: {
      type: [String],
      default: [],
    },

    ipmPractices: {
      type: [String],
      default: [],
    },

    imageReference: {
      type: String,
      default: "",
    },

    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Pest", pestSchema);