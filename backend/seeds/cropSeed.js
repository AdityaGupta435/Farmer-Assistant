require("dotenv").config();

const dns = require("dns");

dns.setServers([
    "8.8.8.8",
    "1.1.1.1"
]);

const mongoose = require("mongoose");
const Crop = require("../models/Crop");

const crops = [
    //Soyabean
    {
        name: "Soybean",
        localNames: ["सोयाबीन", "Soya"],
        description:
            "Soybean is an important Kharif oilseed crop in Maharashtra, including the Marathwada and Vidarbha regions.",
        category: "oilseed",

        suitableSoils: [
            "black",
            "loamy",
            "well_drained"
        ],

        suitableSeasons: [
            "kharif"
        ],

        suitableRegions: [
            "Maharashtra",
            "Vidarbha",
            "Marathwada"
        ],

        waterRequirement: "medium",

        sowingMonths: [
            6,
            7
        ],

        durationDays: {
            min: 96,
            max: 105
        },

        spacing: {
    row: 30,
    plant: 10,
    unit: "cm"
},

seedRate: {
    value: 32,
    unit: "kg/acre"
},

expectedYield: {
    min: 8.7,
    max: 11.9,
    unit: "quintal/acre"
},

        harvestInfo:
            "Sowing should generally follow the onset of monsoon and suitable soil moisture conditions."
    },

    //Cottom
    {
        name: "Cotton",
        localNames: ["कपास", "कापूस"],
        description:
            "Cotton is one of the major commercial crops of Maharashtra.",
        category: "cash_crop",

        suitableSoils: [
            "black",
            "deep_black",
            "loamy"
        ],

        suitableSeasons: [
            "kharif"
        ],

        suitableRegions: [
            "Maharashtra"
        ],

        waterRequirement: "medium",

        sowingMonths: [
            6,
            7
        ],

        durationDays: {
            min: 135,
            max: 180
        },

        spacing: {
    row: 120,
    plant: 90,
    unit: "cm"
},

seedRate: {
    value: 1,
    unit: "kg/acre"
},
expectedYield: {
    min: 8.7,
    max: 11.9,
    unit: "quintal/acre"
},

        harvestInfo:
            "ICAR advises sowing after monsoon onset; short-duration varieties may help where timely harvest is important."
    },

    //Chickpea
    {
        name: "Chickpea",
        localNames: ["चना", "हरभरा", "Gram"],
        description:
            "Chickpea is an important Rabi pulse crop in Maharashtra.",
        category: "pulse",

        suitableSoils: [
            "well_drained",
            "light",
            "medium"
        ],

        suitableSeasons: [
            "rabi"
        ],

        suitableRegions: [
            "Maharashtra"
        ],

        waterRequirement: "low",

        sowingMonths: [
            10,
            11
        ],

        durationDays: {
            min: 100,
            max: 130
        },
        spacing: {
    row: 30,
    plant: 10,
    unit: "cm"
},

seedRate: {
    value: 30,
    unit: "kg/acre"
},
expectedYield: {
    min: 4.5,
    max: 8,
    unit: "quintal/acre"
},

        harvestInfo:
            "ICAR guidance indicates October-November sowing; late sowing should generally be avoided."
    },
    
    //Sorghum
    {
        name: "Sorghum",
        localNames: ["ज्वार", "Jowar"],
        description:
            "Sorghum is cultivated in Maharashtra in both Kharif and Rabi seasons for grain and fodder.",
        category: "cereal",

        suitableSoils: [
            "deep_black",
            "black",
            "medium"
        ],

        suitableSeasons: [
            "kharif",
            "rabi"
        ],

        suitableRegions: [
            "Maharashtra"
        ],

        waterRequirement: "low",

        sowingMonths: [
            6,
            7,
            9
        ],

        durationDays: {
            min: 115,
            max: 120
        },

        spacing: {
    row: 45,
    plant: 15,
    unit: "cm"
},

seedRate: {
    value: 4,
    unit: "kg/acre"
},
expectedYield: {
    min: 4.5,
    max: 8,
    unit: "quintal/acre"
},

        harvestInfo:
            "ICAR recommends early planting for Kharif sorghum and second-half-of-September planting for Rabi sorghum in Maharashtra."
    },

    //Wheat
    {
        name: "Wheat",
        localNames: ["गेहूं", "गहू"],
        description:
            "Wheat is a Rabi cereal crop; timely sowing is important for suitable varieties and conditions.",
        category: "cereal",

        suitableSoils: [
            "loamy",
            "alluvial",
            "black"
        ],

        suitableSeasons: [
            "rabi"
        ],

        suitableRegions: [
            "Maharashtra"
        ],

        waterRequirement: "medium",

        sowingMonths: [
            11
        ],

        durationDays: {
            min: 120,
            max: 150
        },

        spacing: {
    row: 20,
    plant: 5,
    unit: "cm"
},

seedRate: {
    value: 40,
    unit: "kg/acre"
},
expectedYield: {
    min: 10,
    max: 23,
    unit: "quintal/acre"
},

        harvestInfo:
            "For the referenced ICAR HD 3226 practice, timely sowing is in November under irrigated conditions."
    }
];


const seedCrops = async () => {
    try {

        await mongoose.connect(process.env.MONGODB_URI);

        console.log("MongoDB connected for crop seeding");

        await Crop.deleteMany({});

        await Crop.insertMany(crops);

        console.log(
            `${crops.length} crops inserted successfully`
        );

        process.exit(0);

    } catch (error) {

        console.error(
            "Crop seeding error:",
            error
        );

        process.exit(1);
    }
};


seedCrops();