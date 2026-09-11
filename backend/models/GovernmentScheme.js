const mongoose = require("mongoose");


// =====================================================
// Government Scheme Schema
// =====================================================

const governmentSchemeSchema = new mongoose.Schema(
  {
    // =================================================
    // BASIC INFORMATION
    // =================================================

    name: {
      type: String,
      required: true,
      trim: true,
    },

    shortName: {
      type: String,
      default: "",
      trim: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    // =================================================
    // SCHEME LEVEL
    // =================================================

    level: {
      type: String,
      enum: ["central", "state"],
      required: true,
      default: "central",
    },

    state: {
      type: String,
      default: null,
      trim: true,
    },

    // =================================================
    // CATEGORY
    // =================================================

    category: {
      type: String,
      enum: [
        "income_support",
        "crop_insurance",
        "agriculture_credit",
        "subsidy",
        "irrigation",
        "farm_equipment",
        "seeds",
        "fertilizer",
        "soil_health",
        "organic_farming",
        "market_support",
        "livestock",
        "horticulture",
        "pension",
        "other",
      ],
      required: true,
    },

    // =================================================
    // BENEFITS
    // =================================================

    benefits: {
      description: {
        type: String,
        required: true,
        trim: true,
      },

      benefitType: {
        type: String,
        enum: [
          "cash",
          "subsidy",
          "insurance",
          "loan",
          "interest_subvention",
          "equipment",
          "service",
          "training",
          "other",
        ],
        required: true,
      },

      amount: {
        type: Number,
        default: null,
        min: 0,
      },

      amountUnit: {
        type: String,
        default: "INR",
        trim: true,
      },
    },

    // =================================================
    // ELIGIBILITY
    // =================================================

    eligibility: {
      farmerTypes: {
        type: [String],
        default: [],
      },

      socialCategories: {
  type: [String],
  default: [],
},

      landHolding: {
        min: {
          type: Number,
          default: null,
          min: 0,
        },

        max: {
          type: Number,
          default: null,
          min: 0,
        },

        unit: {
          type: String,
          enum: ["acre", "hectare"],
          default: "acre",
        },
      },

      crops: {
        type: [String],
        default: [],
      },

      states: {
        type: [String],
        default: [],
      },

      seasons: {
        type: [String],
        default: [],
      },

      conditions: {
        type: [String],
        default: [],
      },

      dependencies: {
  requiredSchemes: {
    type: [String],
    default: [],
  },
},
    },

    // =================================================
    // REQUIRED DOCUMENTS
    // =================================================

    documentsRequired: {
      type: [String],
      default: [],
    },

    // =================================================
    // APPLICATION
    // =================================================

    application: {
      method: {
        type: String,
        enum: [
          "online",
          "offline",
          "both",
        ],
        default: "online",
      },

      officialUrl: {
        type: String,
        default: "",
        trim: true,
      },

      applicationUrl: {
        type: String,
        default: "",
        trim: true,
      },

      helpline: {
        type: String,
        default: "",
        trim: true,
      },
    },

    // =================================================
    // SOURCE / VERIFICATION
    // =================================================

    source: {
      name: {
        type: String,
        required: true,
        trim: true,
      },

      url: {
        type: String,
        default: "",
        trim: true,
      },
    },

    lastVerified: {
      type: Date,
      default: null,
    },

    // =================================================
    // STATUS
    // =================================================

    isActive: {
      type: Boolean,
      default: true,
    },
  },

  {
    timestamps: true,
  },
);


// =====================================================
// INDEXES
// =====================================================

governmentSchemeSchema.index({
  name: 1,
});

governmentSchemeSchema.index({
  level: 1,
  state: 1,
});

governmentSchemeSchema.index({
  category: 1,
});

governmentSchemeSchema.index({
  isActive: 1,
});


// =====================================================
// MODEL
// =====================================================

module.exports = mongoose.model(
  "GovernmentScheme",
  governmentSchemeSchema,
);