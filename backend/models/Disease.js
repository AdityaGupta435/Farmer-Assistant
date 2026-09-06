

const mongoose = require ("mongoose");

const diseaseSchema = new mongoose.Schema(
  {
    crop: {
      type: String,
      required: true,
      trim: true,
    },

    diseaseName: {
      type: String,
      required: true,
      trim: true,
    },

    localName: {
      type: String,
      default: "",
      trim: true,
    },

    description: {
      type: String,
      default: "",
      trim: true,
    },

    symptoms: {
      type: [String],
      default: [],
    },

    severity: {
      type: String,
      enum: [
        "low",
        "medium",
        "high",
        "critical",
      ],
      default: "medium",
    },

    causes: {
      type: [String],
      default: [],
    },

    treatment: {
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

    imageReference: {
      type: String,
      default: "",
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
  "Disease",
  diseaseSchema,
);