const mongoose = require("mongoose");
require("dotenv").config();
const dns = require("dns");

dns.setServers([
    "8.8.8.8",
    "1.1.1.1"
]);


const Pest = require("../models/Pest");

const MONGO_URI = process.env.MONGODB_URI;

const pests = [
  {
    crop: "Tomato",
    pestName: "Tomato Fruit Borer",
    localName: "टमाटर फल छेदक",
    scientificName: "Helicoverpa armigera",

    description:
      "A major tomato pest whose larvae feed on leaves, flowers and fruits and can seriously reduce marketable yield.",

    identificationSymptoms: [
      "Green or brown caterpillars may be seen on the plant.",
      "Small holes may appear on young fruits.",
      "Caterpillar feeding damage can be seen on leaves and flowers.",
    ],

    damageSymptoms: [
      "Round holes in fruits.",
      "Damaged flowers and buds.",
      "Fruit rotting may develop around feeding holes.",
    ],

    severity: "high",

    favorableConditions: [
      "Warm weather.",
      "Dense crop growth.",
      "Presence of flowering and fruiting plants.",
    ],

    organicControl: [
      "Regularly inspect plants and remove visible caterpillars.",
      "Collect and destroy damaged fruits.",
      "Use pheromone traps for monitoring.",
      "Encourage natural enemies as part of integrated pest management.",
    ],

    chemicalControl: [
      "Use only a currently registered, label-claimed insecticide for tomato fruit borer.",
      "Follow the product label for dose, pre-harvest interval and safety precautions.",
    ],

    prevention: [
      "Remove heavily damaged fruits from the field.",
      "Maintain field sanitation.",
      "Monitor the crop regularly from flowering onwards.",
    ],

    ipmPractices: [
      "Regular pest monitoring.",
      "Use pheromone traps.",
      "Mechanical removal of damaged fruits.",
      "Prefer integrated pest management over unnecessary pesticide use.",
    ],

    imageReference: "",
    isActive: true,
  },

  {
    crop: "Tomato",
    pestName: "Whitefly",
    localName: "सफेद मक्खी",
    scientificName: "Bemisia tabaci",

    description:
      "A small sap-sucking insect commonly found on the underside of leaves. Whiteflies can weaken plants and may transmit viral diseases.",

    identificationSymptoms: [
      "Small white insects are visible mainly on the underside of leaves.",
      "Adults fly away when the plant is disturbed.",
      "Nymphs may remain attached to the underside of leaves.",
    ],

    damageSymptoms: [
      "Yellowing or weakening of leaves.",
      "Sticky honeydew on leaves.",
      "Sooty mould may develop on honeydew-covered surfaces.",
      "Plant growth may become weak under heavy infestation.",
    ],

    severity: "high",

    favorableConditions: [
      "Warm weather.",
      "Dense vegetation.",
      "Presence of alternate weed hosts.",
    ],

    organicControl: [
      "Remove and destroy alternate weed hosts around the crop.",
      "Use yellow sticky traps for monitoring.",
      "Encourage natural enemies.",
      "Avoid unnecessary broad-spectrum insecticide applications.",
    ],

    chemicalControl: [
      "Use only a currently registered, label-claimed insecticide for the crop and pest.",
      "Follow the product label for dose, application method and pre-harvest interval.",
    ],

    prevention: [
      "Monitor the underside of leaves regularly.",
      "Remove alternate weed hosts.",
      "Use healthy planting material.",
      "Use sticky traps for early monitoring.",
    ],

    ipmPractices: [
      "Yellow sticky traps.",
      "Regular scouting.",
      "Weed host management.",
      "Conservation of natural enemies.",
    ],

    imageReference: "",
    isActive: true,
  },

  {
    crop: "Tomato",
    pestName: "Aphid",
    localName: "माहू",
    scientificName: "Aphididae",

    description:
      "Small sap-sucking insects that can occur in colonies on young shoots and the underside of leaves.",

    identificationSymptoms: [
      "Small soft-bodied insects occur in groups on young shoots.",
      "Aphids may be green, yellow, brown or other colors depending on species.",
      "Colonies may occur on the underside of leaves.",
    ],

    damageSymptoms: [
      "Leaf curling.",
      "Yellowing and weak plant growth.",
      "Sticky honeydew on leaves.",
      "Sooty mould may develop.",
    ],

    severity: "medium",

    favorableConditions: [
      "Mild to warm weather.",
      "Tender new plant growth.",
      "Excessive nitrogen growth can favor aphid multiplication.",
    ],

    organicControl: [
      "Remove heavily infested shoots where practical.",
      "Use water spray to dislodge small colonies.",
      "Encourage ladybirds and other natural enemies.",
      "Use neem-based products according to the product label.",
    ],

    chemicalControl: [
      "Use only a currently registered, label-claimed insecticide for the crop and aphid species.",
      "Follow label instructions and pre-harvest interval.",
    ],

    prevention: [
      "Regularly inspect young shoots.",
      "Control alternate weed hosts.",
      "Avoid excessive nitrogen application.",
    ],

    ipmPractices: [
      "Regular scouting.",
      "Conservation of beneficial insects.",
      "Weed management.",
      "Need-based intervention.",
    ],

    imageReference: "",
    isActive: true,
  },

  {
    crop: "Brinjal",
    pestName: "Brinjal Shoot and Fruit Borer",
    localName: "बैंगन तना एवं फल छेदक",
    scientificName: "Leucinodes orbonalis",

    description:
      "A major brinjal pest whose larvae bore into shoots and fruits, causing direct yield and quality losses.",

    identificationSymptoms: [
      "Larvae may bore into tender shoots.",
      "Small holes with frass may be visible on shoots or fruits.",
      "Affected shoots may wilt.",
    ],

    damageSymptoms: [
      "Wilting of young shoots.",
      "Holes in fruits.",
      "Frass may be visible near entry holes.",
      "Infested fruits become unmarketable.",
    ],

    severity: "high",

    favorableConditions: [
      "Warm conditions.",
      "Continuous availability of host plants.",
      "Poor field sanitation.",
    ],

    organicControl: [
      "Regularly remove infested shoots and fruits.",
      "Destroy collected infested plant parts away from the field.",
      "Use pheromone traps for monitoring.",
      "Encourage natural enemies.",
    ],

    chemicalControl: [
      "Use only currently registered, label-claimed insecticides for brinjal shoot and fruit borer.",
      "Follow the product label and pre-harvest interval.",
    ],

    prevention: [
      "Regularly inspect shoots and fruits.",
      "Remove infested plant parts.",
      "Maintain field sanitation.",
      "Use monitoring traps.",
    ],

    ipmPractices: [
      "Pheromone-based monitoring.",
      "Mechanical removal.",
      "Field sanitation.",
      "Need-based chemical intervention.",
    ],

    imageReference: "",
    isActive: true,
  },

  {
    crop: "Cotton",
    pestName: "American Bollworm",
    localName: "अमेरिकन बॉलवर्म",
    scientificName: "Helicoverpa armigera",

    description:
      "A destructive bollworm that can feed on cotton squares, flowers and developing bolls.",

    identificationSymptoms: [
      "Caterpillars may be found on squares, flowers or bolls.",
      "Feeding holes can be visible on developing bolls.",
      "Frass may occur near feeding holes.",
    ],

    damageSymptoms: [
      "Damaged squares and flowers.",
      "Holes in developing bolls.",
      "Loss of developing cotton.",
    ],

    severity: "high",

    favorableConditions: [
      "Warm conditions.",
      "Continuous host availability.",
      "Heavy flowering and boll formation.",
    ],

    organicControl: [
      "Regular scouting.",
      "Remove and destroy heavily infested plant parts where practical.",
      "Use pheromone traps for monitoring.",
      "Encourage natural enemies.",
    ],

    chemicalControl: [
      "Use only currently registered, label-claimed insecticides for cotton bollworms.",
      "Rotate insecticide modes of action according to approved recommendations.",
      "Follow label dose and safety instructions.",
    ],

    prevention: [
      "Monitor squares and bolls regularly.",
      "Use recommended crop varieties.",
      "Maintain field sanitation.",
      "Follow an integrated pest management program.",
    ],

    ipmPractices: [
      "Pheromone traps.",
      "Regular crop scouting.",
      "Natural enemy conservation.",
      "Need-based insecticide application.",
    ],

    imageReference: "",
    isActive: true,
  },

  {
    crop: "Rice",
    pestName: "Brown Planthopper",
    localName: "भूरा माहू",
    scientificName: "Nilaparvata lugens",

    description:
      "A sap-sucking rice pest that feeds near the base of rice plants and can cause rapid plant decline under heavy infestation.",

    identificationSymptoms: [
      "Small brown insects occur near the lower portion of rice plants.",
      "Insects may jump or move rapidly when disturbed.",
      "Heavy populations can form colonies around plant bases.",
    ],

    damageSymptoms: [
      "Yellowing of rice plants.",
      "Plants may dry in patches under severe infestation.",
      "Reduced plant vigor and yield.",
    ],

    severity: "high",

    favorableConditions: [
      "Excessive nitrogen.",
      "Dense crop canopy.",
      "High humidity and favorable warm conditions.",
    ],

    organicControl: [
      "Avoid unnecessary nitrogen application.",
      "Maintain proper plant spacing.",
      "Conserve natural enemies.",
      "Regularly monitor the lower plant canopy.",
    ],

    chemicalControl: [
      "Use only currently registered, label-claimed insecticides for brown planthopper in rice.",
      "Avoid indiscriminate insecticide use that can eliminate natural enemies.",
      "Follow the approved label and safety instructions.",
    ],

    prevention: [
      "Balanced fertilizer management.",
      "Regular monitoring.",
      "Avoid excessive nitrogen.",
      "Maintain recommended plant population.",
    ],

    ipmPractices: [
      "Regular scouting.",
      "Balanced nutrient management.",
      "Natural enemy conservation.",
      "Need-based intervention.",
    ],

    imageReference: "",
    isActive: true,
  },

  {
    crop: "Wheat",
    pestName: "Wheat Aphid",
    localName: "गेहूँ का माहू",
    scientificName: "Aphididae",

    description:
      "Small sap-sucking insects that may occur on wheat leaves, stems and developing ears.",

    identificationSymptoms: [
      "Small aphid colonies on leaves or stems.",
      "Insects may occur around developing ears.",
      "Honeydew may be present under heavy infestation.",
    ],

    damageSymptoms: [
      "Leaf yellowing.",
      "Reduced plant vigor.",
      "Potential reduction in grain development under heavy infestation.",
    ],

    severity: "medium",

    favorableConditions: [
      "Suitable cool to moderate weather.",
      "Excessive succulent plant growth.",
    ],

    organicControl: [
      "Regularly scout the crop.",
      "Conserve ladybirds and other natural enemies.",
      "Avoid unnecessary broad-spectrum insecticides.",
    ],

    chemicalControl: [
      "Use only currently registered, label-claimed insecticides for wheat aphids.",
      "Follow approved label directions and harvest restrictions.",
    ],

    prevention: [
      "Regular crop scouting.",
      "Balanced fertilizer management.",
      "Conserve beneficial insects.",
    ],

    ipmPractices: [
      "Regular monitoring.",
      "Natural enemy conservation.",
      "Balanced nutrient management.",
      "Need-based treatment.",
    ],

    imageReference: "",
    isActive: true,
  },

  {
    crop: "Maize",
    pestName: "Fall Armyworm",
    localName: "फॉल आर्मीवर्म",
    scientificName: "Spodoptera frugiperda",

    description:
      "A caterpillar pest that can cause characteristic feeding damage on maize leaves, especially in young plants.",

    identificationSymptoms: [
      "Caterpillars may be found inside the whorl.",
      "Irregular feeding holes appear on young leaves.",
      "Fresh frass may be present inside the whorl.",
    ],

    damageSymptoms: [
      "Windowing and holes on leaves.",
      "Heavy feeding damage in the whorl.",
      "Severe infestation can reduce plant growth.",
    ],

    severity: "high",

    favorableConditions: [
      "Warm weather.",
      "Continuous maize cultivation.",
      "Presence of volunteer maize or alternate hosts.",
    ],

    organicControl: [
      "Regularly scout young maize plants.",
      "Remove and destroy severely infested plants where practical.",
      "Use biological and botanical options approved for maize.",
      "Encourage natural enemies.",
    ],

    chemicalControl: [
      "Use only currently registered, label-claimed insecticides for fall armyworm in maize.",
      "Apply according to the approved crop-specific label.",
    ],

    prevention: [
      "Early and regular scouting.",
      "Destroy volunteer maize plants.",
      "Avoid unnecessary pesticide applications.",
      "Follow integrated pest management recommendations.",
    ],

    ipmPractices: [
      "Regular whorl inspection.",
      "Biological control.",
      "Field sanitation.",
      "Need-based intervention.",
    ],

    imageReference: "",
    isActive: true,
  },

  {
    crop: "Soybean",
    pestName: "Soybean Girdle Beetle",
    localName: "सोयाबीन गिर्डल बीटल",
    scientificName: "Oberea brevis",

    description:
      "A stem-boring beetle that can weaken soybean stems and cause branches to break or plants to lodge.",

    identificationSymptoms: [
      "Small beetles may be observed on soybean plants.",
      "Characteristic girdling or feeding marks may occur on stems.",
      "Larval activity occurs inside stems.",
    ],

    damageSymptoms: [
      "Stem weakening.",
      "Branches may break.",
      "Affected plants may dry or lodge.",
    ],

    severity: "medium",

    favorableConditions: [
      "Presence of susceptible soybean plants.",
      "Field conditions favorable to pest development.",
    ],

    organicControl: [
      "Regularly inspect stems and plants.",
      "Remove and destroy heavily infested plant material where practical.",
      "Maintain field sanitation.",
    ],

    chemicalControl: [
      "Use only currently registered, label-claimed insecticides for soybean and the target pest.",
      "Follow the product label and safety precautions.",
    ],

    prevention: [
      "Regular scouting.",
      "Maintain field sanitation.",
      "Follow recommended crop management practices.",
    ],

    ipmPractices: [
      "Field scouting.",
      "Mechanical removal where practical.",
      "Field sanitation.",
      "Need-based intervention.",
    ],

    imageReference: "",
    isActive: true,
  },
];

async function seedPests() {
  try {
    if (!MONGO_URI) {
      throw new Error(
        "MONGO_URI is not defined in environment variables."
      );
    }

    await mongoose.connect(MONGO_URI);

    console.log("MongoDB connected.");

    await Pest.deleteMany({});

    const inserted = await Pest.insertMany(pests);

    console.log(
      `Successfully seeded ${inserted.length} pest records.`
    );

    console.log(
      "Pest knowledge base seeding completed."
    );

    process.exit(0);
  } catch (error) {
    console.error(
      "Pest seed error:",
      error
    );

    process.exit(1);
  }
}

seedPests();