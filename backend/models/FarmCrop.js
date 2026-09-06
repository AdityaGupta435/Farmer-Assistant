const mongoose = require("mongoose");

const farmCropSchema = new mongoose.Schema(
  {
    // --------------------------------
    // Farm
    // --------------------------------

    farm: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Farm",
      required: true,
    },

    // --------------------------------
    // Crop Master
    // --------------------------------

    crop: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Crop",
      required: true,
    },

    // --------------------------------
    // Crop Details
    // --------------------------------

    sowingDate: {
      type: Date,
      required: true,
    },

    season: {
      type: String,
      enum: [
        "kharif",
        "rabi",
        "zaid",
        "summer",
        "winter",
        "other",
      ],
      default: "other",
    },

    // --------------------------------
    // Current Growth Stage
    // --------------------------------

    growthStage: {
      type: String,
      enum: [
        "seed",
        "germination",
        "vegetative",
        "flowering",
        "fruiting",
        "maturity",
        "harvest",
      ],
      default: "seed",
    },

    // --------------------------------
    // Crop Status
    // --------------------------------

    status: {
      type: String,
      enum: [
        "planned",
        "growing",
        "harvested",
        "failed",
      ],
      default: "growing",
    },

    // --------------------------------
    // Optional Area
    // --------------------------------

    area: {
      value: {
        type: Number,
        min: 0,
        default: null,
      },

      unit: {
        type: String,
        enum: ["acre", "hectare"],
        default: "acre",
      },
    },

    // --------------------------------
    // Notes
    // --------------------------------

    notes: {
      type: String,
      default: "",
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("FarmCrop", farmCropSchema);