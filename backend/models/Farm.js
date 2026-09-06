const mongoose = require("mongoose");

const farmSchema = new mongoose.Schema(
    {
        farmer: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        farmName: {
            type: String,
            required: true,
            trim: true
        },

        area: {
            value: {
                type: Number,
                required: true,
                min: 0
            },

            unit: {
                type: String,
                enum: ["acre", "hectare"],
                default: "acre"
            }
        },

        soilType: {
            type: String,
            trim: true
        },

        waterSource: {
            type: String,
            enum: [
                "rain",
                "borewell",
                "well",
                "canal",
                "river",
                "other"
            ]
        },

        location: {
    village: {
        type: String,
        trim: true
    },

    district: {
        type: String,
        trim: true
    },

    state: {
        type: String,
        trim: true
    },

    latitude: {
        type: Number,
        min: -90,
        max: 90
    },

    longitude: {
        type: Number,
        min: -180,
        max: 180
    }
}
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Farm", farmSchema);