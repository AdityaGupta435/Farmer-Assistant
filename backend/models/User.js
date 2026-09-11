const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");


const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        phone: {
            type: String,
            required: true,
            unique: true,
            trim: true
        },

        password: {
            type: String,
            required: true,
            minlength: 6,
            select: false
        },

        language: {
            type: String,
            enum: ["hi", "en"],
            default: "hi"
        },

        // Farmer category used for
        // government scheme eligibility
        farmerType: {
    type: String,
    enum: [
        "landholding_farmer_family",
        "farmer",
        "sharecropper",
        "tenant_farmer",
        "loanee_farmer",
        "non_loanee_farmer",
        "small_farmer",
        "marginal_farmer",
        "farmer_group",
        "fpo",
        "cooperative",
        "entrepreneur",
        "startup",
        "other"
    ],
    default: "farmer"
},

    socialCategory: {
  type: String,
  enum: [
    "general",
    "sc",
    "st",
    "obc",
    "other",
  ],
  default: "general",
},

        role: {
            type: String,
            enum: ["farmer", "admin"],
            default: "farmer"
        }
    },

    {
        timestamps: true
    }
);


// =====================================================
// PASSWORD HASH
// =====================================================

userSchema.pre(
    "save",
    async function () {

        if (!this.isModified("password")) {
            return;
        }

        const salt =
            await bcrypt.genSalt(10);

        this.password =
            await bcrypt.hash(
                this.password,
                salt
            );
    }
);


// =====================================================
// PASSWORD VERIFY
// =====================================================

userSchema.methods.comparePassword =
    async function (candidatePassword) {

        return bcrypt.compare(
            candidatePassword,
            this.password
        );
    };


module.exports = mongoose.model(
    "User",
    userSchema
);