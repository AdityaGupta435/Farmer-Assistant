const mongoose = require("mongoose");
const dns = require("dns");

require("dotenv").config();

dns.setServers([
  "8.8.8.8",
  "1.1.1.1",
]);

const Disease = require("../models/Disease");

const MONGO_URI =
  process.env.MONGODB_URI;


const diseases = [

  // ==================================================
  // TOMATO
  // ==================================================

  {
    crop: "Tomato",

    diseaseName: "Early Blight",

    localName: "अर्ली ब्लाइट",

    description:
      "A fungal disease that commonly affects tomato leaves and can reduce plant growth and yield.",

    symptoms: [
      "Small dark spots appear on older leaves.",
      "Spots may develop concentric ring patterns.",
      "Affected leaves gradually turn yellow.",
      "Severely affected leaves may dry and fall.",
    ],

    severity: "medium",

    causes: [
      "Fungal infection.",
      "High humidity.",
      "Prolonged leaf wetness.",
      "Poor air circulation.",
    ],

    treatment: [
      "Remove severely affected leaves.",
      "Avoid unnecessary overhead irrigation.",
      "Improve air circulation around plants.",
      "Use locally approved fungicide according to its label when required.",
    ],

    organicControl: [
      "Remove infected plant material.",
      "Maintain adequate spacing.",
      "Avoid working with plants when foliage is wet.",
    ],

    chemicalControl: [
      "Use only a locally registered fungicide for tomato early blight.",
      "Follow the product label for dose, timing and pre-harvest interval.",
    ],

    prevention: [
      "Use healthy planting material.",
      "Maintain proper plant spacing.",
      "Remove crop residues after harvest.",
      "Avoid prolonged leaf wetness.",
    ],

    isActive: true,
  },


  {
    crop: "Tomato",

    diseaseName: "Late Blight",

    localName: "लेट ब्लाइट",

    description:
      "A destructive disease that can rapidly affect tomato leaves, stems and fruits under favorable conditions.",

    symptoms: [
      "Water-soaked irregular spots appear on leaves.",
      "Brown to dark lesions may expand quickly.",
      "Leaves can become necrotic.",
      "Dark lesions may appear on fruits.",
    ],

    severity: "high",

    causes: [
      "Pathogen infection.",
      "Cool and humid weather.",
      "Extended leaf wetness.",
    ],

    treatment: [
      "Remove badly affected plant material where practical.",
      "Improve field ventilation.",
      "Avoid overhead irrigation.",
      "Use a locally registered fungicide according to the product label.",
    ],

    organicControl: [
      "Remove infected plant debris.",
      "Keep foliage dry where possible.",
      "Maintain adequate spacing.",
    ],

    chemicalControl: [
      "Use only locally registered products for late blight.",
      "Follow the product label strictly.",
    ],

    prevention: [
      "Use healthy planting material.",
      "Monitor plants during cool and humid weather.",
      "Avoid excessive canopy moisture.",
      "Remove infected crop residues.",
    ],

    isActive: true,
  },


  // ==================================================
  // POTATO
  // ==================================================

  {
    crop: "Potato",

    diseaseName: "Early Blight",

    localName: "अर्ली ब्लाइट",

    description:
      "A fungal disease that mainly affects older potato leaves and can reduce plant vigor and yield.",

    symptoms: [
      "Dark brown spots develop on older leaves.",
      "Spots may show concentric rings.",
      "Yellowing may occur around affected areas.",
      "Leaves may dry under severe infection.",
    ],

    severity: "medium",

    causes: [
      "Fungal infection.",
      "Plant stress.",
      "Warm humid conditions.",
      "Extended leaf wetness.",
    ],

    treatment: [
      "Remove severely infected foliage where practical.",
      "Maintain balanced crop nutrition.",
      "Avoid prolonged leaf wetness.",
      "Use a locally registered fungicide when required.",
    ],

    organicControl: [
      "Remove infected crop debris.",
      "Maintain adequate spacing.",
      "Avoid overhead irrigation where possible.",
    ],

    chemicalControl: [
      "Use a locally registered fungicide according to the label.",
    ],

    prevention: [
      "Use healthy seed tubers.",
      "Maintain field sanitation.",
      "Avoid continuous potato cropping.",
      "Maintain balanced plant nutrition.",
    ],

    isActive: true,
  },


  {
    crop: "Potato",

    diseaseName: "Late Blight",

    localName: "लेट ब्लाइट",

    description:
      "A serious potato disease that can spread rapidly under cool, humid and wet conditions.",

    symptoms: [
      "Water-soaked patches appear on leaves.",
      "Brown or black lesions develop rapidly.",
      "White fungal growth may appear under humid conditions.",
      "Tubers may develop dark brown or reddish-brown lesions.",
    ],

    severity: "critical",

    causes: [
      "Pathogen infection.",
      "Cool and humid weather.",
      "Frequent rainfall.",
      "Long periods of leaf wetness.",
    ],

    treatment: [
      "Inspect the crop frequently.",
      "Remove severely affected plant material where practical.",
      "Avoid unnecessary overhead irrigation.",
      "Use locally registered disease-control products according to label directions.",
    ],

    organicControl: [
      "Remove infected crop residues.",
      "Improve field drainage.",
      "Avoid prolonged leaf wetness.",
    ],

    chemicalControl: [
      "Use only locally registered products for potato late blight.",
      "Follow label dose and application interval.",
    ],

    prevention: [
      "Use certified healthy seed.",
      "Maintain proper drainage.",
      "Monitor during favorable weather.",
      "Avoid planting material from diseased fields.",
    ],

    isActive: true,
  },


  // ==================================================
  // COTTON
  // ==================================================

  {
    crop: "Cotton",

    diseaseName: "Bacterial Blight",

    localName: "बैक्टीरियल ब्लाइट",

    description:
      "A bacterial disease that can affect cotton leaves, stems and bolls.",

    symptoms: [
      "Water-soaked spots may appear on leaves.",
      "Leaf spots can become dark and angular.",
      "Vein and veinlet symptoms may develop.",
      "Affected tissues may become dry and necrotic.",
    ],

    severity: "high",

    causes: [
      "Bacterial infection.",
      "Rain splash.",
      "Infected seed or plant debris.",
      "Warm and humid conditions.",
    ],

    treatment: [
      "Remove severely affected plant material where practical.",
      "Maintain field sanitation.",
      "Avoid unnecessary overhead irrigation.",
      "Use locally recommended disease-management practices.",
    ],

    organicControl: [
      "Remove infected crop residues.",
      "Maintain field hygiene.",
      "Use healthy seed.",
    ],

    chemicalControl: [
      "Use only locally registered products recommended for cotton bacterial diseases.",
      "Follow the product label.",
    ],

    prevention: [
      "Use certified healthy seed.",
      "Remove infected residues.",
      "Maintain adequate spacing.",
      "Avoid unnecessary plant injury.",
    ],

    isActive: true,
  },


  // ==================================================
  // WHEAT
  // ==================================================

  {
    crop: "Wheat",

    diseaseName: "Leaf Rust",

    localName: "लीफ रस्ट",

    description:
      "A fungal disease characterized by rust-colored pustules on wheat leaves.",

    symptoms: [
      "Orange to reddish-brown pustules appear on leaves.",
      "Pustules may be scattered across leaf surfaces.",
      "Severe infection can reduce green leaf area.",
      "Premature leaf drying may occur.",
    ],

    severity: "high",

    causes: [
      "Fungal infection.",
      "Favorable temperature and humidity.",
      "Susceptible varieties.",
    ],

    treatment: [
      "Monitor the crop regularly.",
      "Use resistant or tolerant varieties where available.",
      "Use locally registered fungicides when economically justified.",
    ],

    organicControl: [
      "Use resistant varieties.",
      "Maintain field sanitation.",
      "Avoid unnecessary nitrogen application.",
    ],

    chemicalControl: [
      "Use a locally registered fungicide for wheat rust.",
      "Follow the product label and recommended application timing.",
    ],

    prevention: [
      "Use resistant varieties.",
      "Use healthy seed.",
      "Monitor the crop from early growth stages.",
      "Avoid excessive nitrogen application.",
    ],

    isActive: true,
  },


  // ==================================================
  // SOYBEAN
  // ==================================================

  {
    crop: "Soybean",

    diseaseName: "Soybean Rust",

    localName: "सोयाबीन रस्ट",

    description:
      "A fungal disease that can reduce photosynthetic leaf area and yield under favorable conditions.",

    symptoms: [
      "Small yellowish spots may appear on leaves.",
      "Rust-colored pustules may develop on the underside of leaves.",
      "Leaves may yellow and fall prematurely.",
      "Severe infection can reduce plant vigor.",
    ],

    severity: "high",

    causes: [
      "Fungal infection.",
      "Favorable humidity.",
      "Extended periods of leaf wetness.",
    ],

    treatment: [
      "Monitor the crop regularly.",
      "Remove heavily affected material where practical.",
      "Use locally registered fungicide when required.",
    ],

    organicControl: [
      "Maintain field sanitation.",
      "Use suitable varieties where available.",
      "Avoid excessive canopy humidity.",
    ],

    chemicalControl: [
      "Use only locally registered fungicides for soybean rust.",
      "Follow label instructions carefully.",
    ],

    prevention: [
      "Use healthy seed.",
      "Monitor crops during favorable weather.",
      "Maintain good field management.",
      "Use recommended resistant or tolerant varieties where available.",
    ],

    isActive: true,
  },


  // ==================================================
  // MAIZE
  // ==================================================

  {
    crop: "Maize",

    diseaseName: "Common Rust",

    localName: "कॉमन रस्ट",

    description:
      "A fungal disease that produces rust-colored pustules on maize leaves.",

    symptoms: [
      "Small reddish-brown pustules appear on leaves.",
      "Pustules may occur on both leaf surfaces.",
      "Severe infection can reduce leaf area.",
      "Leaves may dry prematurely.",
    ],

    severity: "medium",

    causes: [
      "Fungal infection.",
      "Moderate temperature.",
      "High humidity.",
    ],

    treatment: [
      "Monitor disease development.",
      "Use tolerant varieties where available.",
      "Use locally registered fungicide when required.",
    ],

    organicControl: [
      "Use tolerant varieties.",
      "Maintain crop sanitation.",
      "Avoid excessive humidity within the crop canopy.",
    ],

    chemicalControl: [
      "Use locally registered products for maize rust.",
      "Follow label instructions.",
    ],

    prevention: [
      "Use healthy seed.",
      "Use tolerant varieties.",
      "Monitor crops regularly.",
      "Maintain balanced crop nutrition.",
    ],

    isActive: true,
  },


  {
    crop: "Maize",

    diseaseName: "Northern Leaf Blight",

    localName: "नॉर्दर्न लीफ ब्लाइट",

    description:
      "A fungal disease that produces elongated lesions on maize leaves.",

    symptoms: [
      "Long gray-green or brown lesions appear on leaves.",
      "Lesions may enlarge rapidly.",
      "Several lesions can merge together.",
      "Severe infection reduces green leaf area.",
    ],

    severity: "high",

    causes: [
      "Fungal infection.",
      "Cool and humid conditions.",
      "Susceptible varieties.",
    ],

    treatment: [
      "Monitor affected fields.",
      "Use tolerant varieties.",
      "Improve crop management.",
      "Use locally registered fungicide when recommended.",
    ],

    organicControl: [
      "Use tolerant varieties.",
      "Rotate crops where practical.",
      "Manage infected crop residues.",
    ],

    chemicalControl: [
      "Use only locally registered products for maize leaf blight.",
      "Follow label directions.",
    ],

    prevention: [
      "Use tolerant varieties.",
      "Practice crop rotation.",
      "Use healthy seed.",
      "Manage crop residues.",
    ],

    isActive: true,
  },
];


const seedDiseases = async () => {
  try {

    if (!MONGO_URI) {
      throw new Error(
        "MONGODB_URI is not defined in .env"
      );
    }

    await mongoose.connect(MONGO_URI);

    console.log(
      "MongoDB connected for disease seed"
    );

    await Disease.deleteMany({});

    await Disease.insertMany(diseases);

    console.log(
      `${diseases.length} diseases seeded successfully`
    );

    await mongoose.disconnect();

  } catch (error) {

    console.error(
      "Disease seed error:",
      error
    );

    process.exit(1);
  }
};


seedDiseases();