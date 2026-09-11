require("dotenv").config();

const connectDB = require("./config/database");
const {
  getEligibleGovernmentSchemes,
} = require("./services/governmentSchemeService");

const tests = [
  {
    name: "Maharashtra + General + Wheat + 2 hectare",
    farmer: {
      state: "Maharashtra",
      farmerType: "farmer",
      socialCategory: "general",
    },
    farm: {
      location: { state: "Maharashtra" },
      area: { value: 2, unit: "hectare" },
    },
    crop: "Wheat",
  },

  {
    name: "Maharashtra + SC + Wheat + 2 hectare",
    farmer: {
      state: "Maharashtra",
      farmerType: "farmer",
      socialCategory: "sc",
    },
    farm: {
      location: { state: "Maharashtra" },
      area: { value: 2, unit: "hectare" },
    },
    crop: "Wheat",
  },

  {
    name: "Maharashtra + ST + Soybean + 2 hectare",
    farmer: {
      state: "Maharashtra",
      farmerType: "farmer",
      socialCategory: "st",
    },
    farm: {
      location: { state: "Maharashtra" },
      area: { value: 2, unit: "hectare" },
    },
    crop: "Soybean",
  },

  {
    name: "Maharashtra + ST + Soybean + 10 hectare",
    farmer: {
      state: "Maharashtra",
      farmerType: "farmer",
      socialCategory: "st",
    },
    farm: {
      location: { state: "Maharashtra" },
      area: { value: 10, unit: "hectare" },
    },
    crop: "Soybean",
  },

  {
    name: "Maharashtra + Farmer + Mango",
    farmer: {
      state: "Maharashtra",
      farmerType: "farmer",
      socialCategory: "general",
    },
    farm: {
      location: { state: "Maharashtra" },
      area: { value: 2, unit: "hectare" },
    },
    crop: "Mango",
  },

  {
    name: "Maharashtra + Farmer + Cotton + 5 acre",
    farmer: {
      state: "Maharashtra",
      farmerType: "farmer",
      socialCategory: "general",
    },
    farm: {
      location: { state: "Maharashtra" },
      area: { value: 5, unit: "acre" },
    },
    crop: "Cotton",
  },

  {
    name: "Other State + Farmer + Wheat",
    farmer: {
      state: "Madhya Pradesh",
      farmerType: "farmer",
      socialCategory: "general",
    },
    farm: {
      location: { state: "Madhya Pradesh" },
      area: { value: 2, unit: "hectare" },
    },
    crop: "Wheat",
  },

  {
    name: "Maharashtra + Small Farmer + Wheat + 1 hectare",
    farmer: {
      state: "Maharashtra",
      farmerType: "small_farmer",
      socialCategory: "general",
    },
    farm: {
      location: { state: "Maharashtra" },
      area: { value: 1, unit: "hectare" },
    },
    crop: "Wheat",
  },

  {
    name: "Maharashtra + Marginal Farmer + Wheat + 0.5 hectare",
    farmer: {
      state: "Maharashtra",
      farmerType: "marginal_farmer",
      socialCategory: "general",
    },
    farm: {
      location: { state: "Maharashtra" },
      area: { value: 0.5, unit: "hectare" },
    },
    crop: "Wheat",
  },

  {
    name: "Maharashtra + Farmer + No Crop",
    farmer: {
      state: "Maharashtra",
      farmerType: "farmer",
      socialCategory: "general",
    },
    farm: {
      location: { state: "Maharashtra" },
      area: { value: 2, unit: "hectare" },
    },
    crop: null,
  },
];

const run = async () => {
  try {
    await connectDB();

    console.log("\n========================================");
    console.log("ELIGIBILITY ENGINE TEST MATRIX");
    console.log("========================================\n");

    for (const test of tests) {
      console.log(`\n▶ ${test.name}`);

      const result = await getEligibleGovernmentSchemes(
        test.farmer,
        test.farm,
        test.crop
      );

      const eligible = result.filter(
        (item) => item?.eligibility?.eligible === true
      );

      const notEligible = result.filter(
        (item) => item?.eligibility?.eligible === false
      );

      console.log(`   Evaluated: ${result.length}`);
      console.log(`   Eligible: ${eligible.length}`);
      console.log(`   Not eligible: ${notEligible.length}`);

      console.log(
        `   Schemes: ${
          eligible
            .map((item) => item?.shortName)
            .join(", ") || "None"
        }`
      );

      const failedChecks = notEligible
        .slice(0, 3)
        .map((item) => {
          const failed = Object.entries(
            item?.eligibility?.checks || {}
          )
            .filter(([, value]) => value === false)
            .map(([key]) => key);

          return `${item?.shortName}: ${
            failed.join(", ") || "No failed check"
          }`;
        });

      if (failedChecks.length > 0) {
        console.log("   Sample failures:");

        failedChecks.forEach((failure) => {
          console.log(`      - ${failure}`);
        });
      }
    }

    console.log("\n========================================");
    console.log("TEST MATRIX COMPLETE");
    console.log("========================================\n");
  } catch (error) {
    console.error("\n❌ Test matrix failed:");
    console.error(error.message);
    process.exit(1);
  }
};

run();