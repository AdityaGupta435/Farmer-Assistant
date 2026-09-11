require("dotenv").config();

const mongoose = require("mongoose");

const GovernmentScheme = require("./models/GovernmentScheme");

const connectDB = require("./config/database");


// =====================================================
// VALID VALUES
// =====================================================

const VALID_CATEGORIES = [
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
];

const VALID_LEVELS = [
  "central",
  "state",
];

const VALID_SOCIAL_CATEGORIES = [
  "general",
  "sc",
  "st",
  "obc",
  "other",
];

const VALID_FARMER_TYPES = [
  "landholding_farmer_family",
  "farmer",
  "sharecropper",
  "tenant_farmer",
  "loanee_farmer",
  "non_loanee_farmer",
  "small_farmer",
  "marginal_farmer",

  // Farmer organizations
  "farmer_group",
  "fpo",
  "farmer_producer_organization",

  // Cooperatives
  "cooperative",
  "primary_agricultural_cooperative_society",

  // Business / entrepreneurship
  "entrepreneur",
  "agriculture_entrepreneur",
  "startup",

  // Other eligible entities
  "other_eligible_entity",
  "other",
];

const VALID_CROP_GROUPS = [
  "cereal",
  "pulse",
  "oilseed",
  "cash_crop",
  "fruit",
  "vegetable",
  "spice",
  "food_grains",
  "oilseeds",
  "field_crops",
  "horticulture_crops",
  "fruit_crops",

  // notified groups
  "notified_food_crops",
  "notified_oilseeds",
  "notified_annual_commercial_crops",
  "notified_horticultural_crops",

  "all_crops",
];

const VALID_AREA_UNITS = [
  "acre",
  "hectare",
];


// =====================================================
// HELPERS
// =====================================================

const addIssue = (
  issues,
  scheme,
  message
) => {
  issues.push({
    shortName:
      scheme.shortName || "UNKNOWN",

    name:
      scheme.name || "UNKNOWN",

    issue: message,
  });
};


const isNonEmptyString = (value) => {
  return (
    typeof value === "string" &&
    value.trim().length > 0
  );
};


// =====================================================
// MAIN QUALITY CHECK
// =====================================================

const runQualityCheck = async () => {
  try {

    await connectDB();

    console.log("");
    console.log("=================================");
    console.log("Government Scheme Quality Check");
    console.log("=================================");
    console.log("");

    const schemes =
      await GovernmentScheme.find({})
        .sort({ shortName: 1 })
        .lean();

    const issues = [];

    // -------------------------------------------------
    // TOTAL
    // -------------------------------------------------

    console.log(
      `Total schemes found: ${schemes.length}`
    );

    // -------------------------------------------------
    // DUPLICATE SHORT NAMES
    // -------------------------------------------------

    const shortNameMap = new Map();

    for (const scheme of schemes) {

      const shortName =
        String(
          scheme.shortName || ""
        )
          .trim()
          .toLowerCase();

      if (!shortName) continue;

      if (!shortNameMap.has(shortName)) {
        shortNameMap.set(
          shortName,
          []
        );
      }

      shortNameMap
        .get(shortName)
        .push(scheme);
    }

    for (
      const [shortName, matchingSchemes]
      of shortNameMap
    ) {

      if (matchingSchemes.length > 1) {

        issues.push({
          shortName,
          name: matchingSchemes
            .map((item) => item.name)
            .join(" | "),
          issue:
            "Duplicate shortName found",
        });

      }
    }


    // -------------------------------------------------
    // SCHEME VALIDATION
    // -------------------------------------------------

    for (const scheme of schemes) {

      // -----------------------------------------------
      // REQUIRED FIELDS
      // -----------------------------------------------

      if (!isNonEmptyString(scheme.name)) {
        addIssue(
          issues,
          scheme,
          "Missing scheme name"
        );
      }

      if (
        !isNonEmptyString(
          scheme.shortName
        )
      ) {
        addIssue(
          issues,
          scheme,
          "Missing shortName"
        );
      }

      if (
        !isNonEmptyString(
          scheme.description
        )
      ) {
        addIssue(
          issues,
          scheme,
          "Missing description"
        );
      }


      // -----------------------------------------------
      // LEVEL
      // -----------------------------------------------

      if (
        !VALID_LEVELS.includes(
          scheme.level
        )
      ) {
        addIssue(
          issues,
          scheme,
          `Invalid level: ${scheme.level}`
        );
      }


      // -----------------------------------------------
      // CATEGORY
      // -----------------------------------------------

      if (
        !VALID_CATEGORIES.includes(
          scheme.category
        )
      ) {
        addIssue(
          issues,
          scheme,
          `Invalid category: ${scheme.category}`
        );
      }


      // -----------------------------------------------
      // STATE
      // -----------------------------------------------

      if (
        scheme.level === "state" &&
        !isNonEmptyString(
          scheme.state
        )
      ) {
        addIssue(
          issues,
          scheme,
          "State-level scheme is missing state"
        );
      }


      // -----------------------------------------------
      // ELIGIBILITY
      // -----------------------------------------------

      const eligibility =
        scheme.eligibility || {};


      // -----------------------------------------------
      // FARMER TYPES
      // -----------------------------------------------

      if (
        !Array.isArray(
          eligibility.farmerTypes
        )
      ) {

        addIssue(
          issues,
          scheme,
          "eligibility.farmerTypes must be an array"
        );

      } else {

        for (
          const farmerType
          of eligibility.farmerTypes
        ) {

          if (
            !VALID_FARMER_TYPES.includes(
              farmerType
            )
          ) {

            addIssue(
              issues,
              scheme,
              `Invalid farmerType: ${farmerType}`
            );

          }

        }

      }


      // -----------------------------------------------
      // SOCIAL CATEGORIES
      // -----------------------------------------------

      if (
        Array.isArray(
          eligibility.socialCategories
        )
      ) {

        for (
          const category
          of eligibility.socialCategories
        ) {

          if (
            !VALID_SOCIAL_CATEGORIES.includes(
              category
            )
          ) {

            addIssue(
              issues,
              scheme,
              `Invalid socialCategory: ${category}`
            );

          }

        }

      }


      // -----------------------------------------------
      // CROPS
      // -----------------------------------------------

      if (
        !Array.isArray(
          eligibility.crops
        )
      ) {

        addIssue(
          issues,
          scheme,
          "eligibility.crops must be an array"
        );

      } else {

        for (
          const crop
          of eligibility.crops
        ) {

          if (
            !isNonEmptyString(crop)
          ) {

            addIssue(
              issues,
              scheme,
              "Invalid empty crop entry"
            );

          }

        }

      }


      // -----------------------------------------------
      // STATES
      // -----------------------------------------------

      if (
        !Array.isArray(
          eligibility.states
        )
      ) {

        addIssue(
          issues,
          scheme,
          "eligibility.states must be an array"
        );

      }


      // -----------------------------------------------
      // LAND HOLDING
      // -----------------------------------------------

      const landHolding =
        eligibility.landHolding;

      if (landHolding) {

        if (
          landHolding.min !== null &&
          landHolding.min !== undefined
        ) {

          if (
            typeof landHolding.min !== "number" ||
            !Number.isFinite(
              landHolding.min
            ) ||
            landHolding.min < 0
          ) {

            addIssue(
              issues,
              scheme,
              "Invalid landHolding.min"
            );

          }

        }


        if (
          landHolding.max !== null &&
          landHolding.max !== undefined
        ) {

          if (
            typeof landHolding.max !== "number" ||
            !Number.isFinite(
              landHolding.max
            ) ||
            landHolding.max < 0
          ) {

            addIssue(
              issues,
              scheme,
              "Invalid landHolding.max"
            );

          }

        }


        if (
          landHolding.min !== null &&
          landHolding.min !== undefined &&
          landHolding.max !== null &&
          landHolding.max !== undefined &&
          landHolding.min > landHolding.max
        ) {

          addIssue(
            issues,
            scheme,
            "landHolding.min cannot be greater than max"
          );

        }


        if (
          landHolding.unit &&
          !VALID_AREA_UNITS.includes(
            landHolding.unit
          )
        ) {

          addIssue(
            issues,
            scheme,
            `Invalid landHolding.unit: ${landHolding.unit}`
          );

        }

      }


      // -----------------------------------------------
      // APPLICATION
      // -----------------------------------------------

      if (
        scheme.application &&
        typeof scheme.application !== "object"
      ) {

        addIssue(
          issues,
          scheme,
          "Invalid application object"
        );

      }


      // -----------------------------------------------
      // SOURCE
      // -----------------------------------------------

      if (
        scheme.source &&
        typeof scheme.source !== "object"
      ) {

        addIssue(
          issues,
          scheme,
          "Invalid source object"
        );

      }


      // -----------------------------------------------
      // ACTIVE
      // -----------------------------------------------

      if (
        typeof scheme.isActive !== "boolean"
      ) {

        addIssue(
          issues,
          scheme,
          "isActive must be boolean"
        );

      }

    }


    // =================================================
    // RESULT
    // =================================================

    console.log("");

    console.log(
      "---------------------------------"
    );

    if (issues.length === 0) {

      console.log(
        "RESULT: PASS"
      );

      console.log(
        "All government schemes passed structural validation."
      );

    } else {

      console.log(
        `RESULT: FAIL (${issues.length} issues)`
      );

      console.log("");

      for (const issue of issues) {

        console.log(
          `[${issue.shortName}] ${issue.issue}`
        );

      }

    }


    console.log("");

    console.log(
      "================================="
    );

    console.log(
      `Total : ${schemes.length}`
    );

    console.log(
      `Issues: ${issues.length}`
    );

    console.log(
      `Valid : ${schemes.length - new Set(
        issues.map(
          (item) => item.shortName
        )
      ).size}`
    );

    console.log(
      "================================="
    );


  } catch (error) {

    console.error(
      "Quality check failed:",
      error.message
    );

    process.exitCode = 1;

  } finally {

    await mongoose.connection.close();

    console.log(
      "MongoDB connection closed"
    );

  }
};


// =====================================================
// RUN
// =====================================================

runQualityCheck();