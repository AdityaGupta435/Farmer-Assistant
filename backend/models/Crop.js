const mongoose = require("mongoose");

const cropSchema = new mongoose.Schema(
  {
    // -------------------------
    // Basic Information
    // -------------------------

    name: {
      type: String,
      required: true,
      trim: true,
    },

    localNames: {
      type: [String],
      default: [],
    },

    description: {
      type: String,
      default: "",
    },

    generalInformation: {
      type: String,
      default: "",
    },

    category: {
      type: String,
      enum: [
        "cereal",
        "pulse",
        "oilseed",
        "cash_crop",
        "vegetable",
        "fruit",
        "spice",
        "other",
      ],
      default: "other",
    },

    image: {
  url: {
    type: String,
    default: "",
  },

  alt: {
    type: String,
    default: "",
  },

  searchTerm: {
    type: String,
    default: "",
  },

  sourceUrl: {
    type: String,
    default: "",
  },

  sourceName: {
    type: String,
    default: "",
  },

  author: {
    type: String,
    default: "",
  },

  license: {
    type: String,
    default: "",
  },
},

    // -------------------------
    // Growing Conditions
    // -------------------------

    suitableSoils: {
      type: [String],
      default: [],
    },

    suitableSeasons: {
      type: [String],
      default: [],
    },

    suitableRegions: {
      type: [String],
      default: [],
    },

    temperature: {
      min: {
        type: Number,
        default: null,
      },

      max: {
        type: Number,
        default: null,
      },
    },

    rainfall: {
      min: {
        type: Number,
        default: null,
      },

      max: {
        type: Number,
        default: null,
      },
    },

    waterRequirement: {
      type: String,
      enum: ["very_low", "low", "medium", "high", "very_high"],
      default: "medium",
    },

    climate: {
      type: String,
      default: "",
    },

    // -------------------------
    // Farming Information
    // -------------------------

    sowingMonths: {
      type: [Number],
      default: [],
    },

    durationDays: {
      min: {
        type: Number,
        required: true,
      },

      max: {
        type: Number,
        required: true,
      },
    },

    spacing: {
      row: {
        type: Number,
        default: null,
      },

      plant: {
        type: Number,
        default: null,
      },

      unit: {
        type: String,
        default: "cm",
      },
    },

    seedRate: {
      value: {
        type: Number,
        default: null,
      },

      unit: {
        type: String,
        default: "kg/acre",
      },
    },

    // -------------------------
    // Crop Advice Knowledge
    // -------------------------

    sowingInfo: {
      type: String,
      default: "",
    },

    fertilizerInfo: {
      type: String,
      default: "",
    },

    irrigationInfo: {
      type: String,
      default: "",
    },

    pestInfo: {
      type: String,
      default: "",
    },

    diseaseInfo: {
      type: String,
      default: "",
    },

    preventionInfo: {
      type: String,
      default: "",
    },

    // -------------------------
    // Production
    // -------------------------

    expectedYield: {
      min: {
        type: Number,
        default: null,
      },

      max: {
        type: Number,
        default: null,
      },

      unit: {
        type: String,
        default: "quintal/acre",
      },
    },

    harvestInfo: {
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

module.exports = mongoose.model("Crop", cropSchema);