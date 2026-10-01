const mongoose = require("mongoose");

const farmingTransactionSchema = new mongoose.Schema(
  {
    // --------------------------------
    // Farmer
    // --------------------------------

    farmer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    // --------------------------------
    // Farm
    // --------------------------------

    farm: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Farm",
      required: true,
      index: true,
    },

    // --------------------------------
    // Farm Crop / Crop Cycle
    // --------------------------------

    farmCrop: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "FarmCrop",
      required: true,
      index: true,
    },

    // --------------------------------
    // Transaction Type
    // --------------------------------

    type: {
      type: String,
      enum: ["expense", "income"],
      required: true,
      index: true,
    },

    // --------------------------------
    // Transaction Category
    // --------------------------------

    category: {
      type: String,
      enum: [
        // Expense
        "seeds",
        "fertilizer",
        "pesticide",
        "labour",
        "machinery",
        "irrigation",
        "fuel",
        "transport",
        "rent",

        // Income
        "crop_sale",
        "livestock_sale",
        "government_support",

        // Common
        "other",
      ],
      required: true,
      index: true,
    },

    // --------------------------------
    // Amount
    // --------------------------------

    amount: {
      type: Number,
      required: true,
      min: [0.01, "Amount must be greater than 0"],
    },

    // --------------------------------
    // Transaction Date
    // --------------------------------

    date: {
      type: Date,
      required: true,
      index: true,
    },

    // --------------------------------
    // Description
    // --------------------------------

    description: {
      type: String,
      trim: true,
      maxlength: 500,
      default: "",
    },

    // --------------------------------
    // Payment Method
    // --------------------------------

    paymentMethod: {
      type: String,
      enum: [
        "cash",
        "upi",
        "bank_transfer",
        "card",
        "other",
      ],
      default: "cash",
    },

    // --------------------------------
    // Optional Notes
    // --------------------------------

    notes: {
      type: String,
      trim: true,
      maxlength: 1000,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);


// =====================================================
// INDEXES
// =====================================================

farmingTransactionSchema.index({
  farmer: 1,
  farm: 1,
  farmCrop: 1,
  date: -1,
});

farmingTransactionSchema.index({
  farmer: 1,
  type: 1,
  date: -1,
});

farmingTransactionSchema.index({
  farmer: 1,
  category: 1,
  date: -1,
});


// =====================================================
// MODEL
// =====================================================

module.exports = mongoose.model(
  "FarmingTransaction",
  farmingTransactionSchema
);