const GovernmentScheme = require("../models/GovernmentScheme");
const Crop = require("../models/Crop");

// =====================================================
// NORMALIZE VALUE
// =====================================================

const normalize = (value) => {
  if (value === undefined || value === null) {
    return "";
  }

  return String(value)
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");
};

// =====================================================
// CROP CATEGORY → SCHEME CROP GROUP
// =====================================================

const CROP_CATEGORY_GROUPS = {
  food_grains: [
    "cereal",
    "pulse",
  ],

  oilseeds: [
    "oilseed",
  ],

  field_crops: [
    "cereal",
    "pulse",
    "oilseed",
    "cash_crop",
  ],

  horticulture_crops: [
    "fruit",
    "vegetable",
    "spice",
  ],

  fruit_crops: [
    "fruit",
  ],
};

// =====================================================
// CHECK ARRAY MATCH
// =====================================================

const matchesArray = (
  value,
  allowedValues = []
) => {
  if (
    value === undefined ||
    value === null ||
    !Array.isArray(allowedValues)
  ) {
    return false;
  }

  const normalizedValue = normalize(value);

  if (!normalizedValue) {
    return false;
  }

  return allowedValues.some(
    (item) =>
      normalize(item) === normalizedValue
  );
};

// =====================================================
// CHECK STATE
// =====================================================

const matchesState = (
  state,
  scheme
) => {
  const normalizedState = normalize(state);

  // Central schemes are applicable across India
  if (
    normalize(scheme?.level) === "central"
  ) {
    return true;
  }

  // State is required for state-level schemes
  if (!normalizedState) {
    return false;
  }

  // Specific scheme state
  if (
    scheme?.state &&
    normalize(scheme.state) === normalizedState
  ) {
    return true;
  }

  // Eligibility state list
  const allowedStates =
    Array.isArray(scheme?.eligibility?.states)
      ? scheme.eligibility.states
      : [];

  // No state restriction
  if (allowedStates.length === 0) {
    return true;
  }

  return allowedStates.some((item) => {
    const normalizedItem = normalize(item);

    return (
      normalizedItem === normalizedState ||
      normalizedItem ===
        "all states and union territories" ||
      normalizedItem === "all states" ||
      normalizedItem ===
        "participating states and union territories"
    );
  });
};

// =====================================================
// EXTRACT CROP NAME
// =====================================================

const getCropName = (crop) => {
  if (
    crop === undefined ||
    crop === null
  ) {
    return "";
  }

  if (typeof crop === "string") {
    return normalize(crop);
  }

  return normalize(
    crop?.name ||
      crop?.cropName ||
      crop?.localName ||
      ""
  );
};

// =====================================================
// CHECK CROP
// =====================================================

const matchesCrop = (
  crop,
  scheme
) => {
  const allowedCrops =
    Array.isArray(scheme?.eligibility?.crops)
      ? scheme.eligibility.crops
      : [];

  // No crop restriction
  if (allowedCrops.length === 0) {
    return true;
  }

  const farmerCrop = getCropName(crop);

  // Crop is required when scheme has restriction
  if (!farmerCrop) {
    return false;
  }

  const cropCategory = normalize(
    crop?.category
  );

  return allowedCrops.some((item) => {
    const normalizedItem = normalize(item);

    if (!normalizedItem) {
      return false;
    }

    // 1. Exact crop match
    if (
      normalizedItem === farmerCrop
    ) {
      return true;
    }

    // 2. Category-based match
    const allowedCategories =
      CROP_CATEGORY_GROUPS[normalizedItem];

    if (Array.isArray(allowedCategories)) {
      return allowedCategories.includes(
        cropCategory
      );
    }

    // 3. Notified crop groups
    if (
      normalizedItem ===
      "notified_food_crops"
    ) {
      return [
        "cereal",
        "pulse",
      ].includes(cropCategory);
    }

    if (
      normalizedItem ===
      "notified_oilseeds"
    ) {
      return cropCategory === "oilseed";
    }

    if (
      normalizedItem ===
      "notified_annual_commercial_crops"
    ) {
      return cropCategory === "cash_crop";
    }

    if (
      normalizedItem ===
      "notified_horticultural_crops"
    ) {
      return [
        "fruit",
        "vegetable",
        "spice",
      ].includes(cropCategory);
    }

    // 4. all_crops is the only wildcard
    if (
      normalizedItem === "all_crops"
    ) {
      return true;
    }

    return false;
  });
};

// =====================================================
// NORMALIZE FARM AREA
// =====================================================

const getFarmArea = (
  farm = {}
) => {
  // Current Farm schema
  if (
    farm?.area &&
    typeof farm.area === "object"
  ) {
    const value = Number(
      farm.area.value
    );

    if (
      !Number.isFinite(value) ||
      value < 0
    ) {
      return null;
    }

    const unit = normalize(
      farm.area.unit || "acre"
    );

    if (
      ![
        "acre",
        "hectare",
      ].includes(unit)
    ) {
      return null;
    }

    return {
      value,
      unit,
    };
  }

  // Backward-compatible numeric area
  if (
    farm?.area !== undefined &&
    farm?.area !== null &&
    typeof farm.area !== "object"
  ) {
    const value = Number(
      farm.area
    );

    if (
      !Number.isFinite(value) ||
      value < 0
    ) {
      return null;
    }

    return {
      value,
      unit: "acre",
    };
  }

  // Legacy landArea field
  if (
    farm?.landArea !== undefined &&
    farm?.landArea !== null
  ) {
    if (
      typeof farm.landArea === "object"
    ) {
      const value = Number(
        farm.landArea.value
      );

      if (
        !Number.isFinite(value) ||
        value < 0
      ) {
        return null;
      }

      const unit = normalize(
        farm.landArea.unit || "acre"
      );

      if (
        ![
          "acre",
          "hectare",
        ].includes(unit)
      ) {
        return null;
      }

      return {
        value,
        unit,
      };
    }

    const value = Number(
      farm.landArea
    );

    if (
      !Number.isFinite(value) ||
      value < 0
    ) {
      return null;
    }

    return {
      value,
      unit: "acre",
    };
  }

  return null;
};

// =====================================================
// CONVERT AREA
// =====================================================

const convertArea = (
  value,
  fromUnit,
  toUnit
) => {
  if (
    value === undefined ||
    value === null
  ) {
    return null;
  }

  const numericValue = Number(value);

  if (
    !Number.isFinite(numericValue) ||
    numericValue < 0
  ) {
    return null;
  }

  const from = normalize(fromUnit);
  const to = normalize(toUnit);

  const validUnits = [
    "acre",
    "hectare",
  ];

  if (
    !validUnits.includes(from) ||
    !validUnits.includes(to)
  ) {
    return null;
  }

  if (from === to) {
    return numericValue;
  }

  // Acre -> Hectare
  if (
    from === "acre" &&
    to === "hectare"
  ) {
    return numericValue * 0.404686;
  }

  // Hectare -> Acre
  if (
    from === "hectare" &&
    to === "acre"
  ) {
    return numericValue / 0.404686;
  }

  return null;
};

// =====================================================
// CHECK LAND HOLDING
// =====================================================

const matchesLandHolding = (
  landArea,
  scheme
) => {
  const landHolding =
    scheme?.eligibility?.landHolding;

  // No land restriction
  if (!landHolding) {
    return true;
  }

  // No farmer land data
  if (
    landArea === undefined ||
    landArea === null
  ) {
    return false;
  }

  let areaValue;
  let areaUnit;

  // Area object
  if (
    typeof landArea === "object"
  ) {
    areaValue = Number(
      landArea.value
    );

    areaUnit = normalize(
      landArea.unit || "acre"
    );
  } else {
    // Backward compatibility
    areaValue = Number(
      landArea
    );

    areaUnit = "acre";
  }

  // Validate area
  if (
    !Number.isFinite(areaValue) ||
    areaValue < 0
  ) {
    return false;
  }

  // Scheme unit
  const schemeUnit = normalize(
    landHolding.unit || areaUnit
  );

  if (
    ![
      "acre",
      "hectare",
    ].includes(schemeUnit)
  ) {
    return false;
  }

  // Convert farmer area to scheme unit
  const convertedArea = convertArea(
    areaValue,
    areaUnit,
    schemeUnit
  );

  if (convertedArea === null) {
    return false;
  }

  // Minimum land holding
  if (
    landHolding.min !== null &&
    landHolding.min !== undefined
  ) {
    const min = Number(
      landHolding.min
    );

    if (!Number.isFinite(min)) {
      return false;
    }

    if (convertedArea < min) {
      return false;
    }
  }

  // Maximum land holding
  if (
    landHolding.max !== null &&
    landHolding.max !== undefined
  ) {
    const max = Number(
      landHolding.max
    );

    if (!Number.isFinite(max)) {
      return false;
    }

    if (convertedArea > max) {
      return false;
    }
  }

  return true;
};

// =====================================================
// CHECK FARMER TYPE
// =====================================================

const matchesFarmerType = (
  farmerType,
  scheme
) => {
  const farmerTypes =
    Array.isArray(
      scheme?.eligibility?.farmerTypes
    )
      ? scheme.eligibility.farmerTypes
      : [];

  // No farmer type restriction
  if (farmerTypes.length === 0) {
    return true;
  }

  if (
    farmerType === undefined ||
    farmerType === null
  ) {
    return false;
  }

  return matchesArray(
    farmerType,
    farmerTypes
  );
};

// =====================================================
// CHECK SOCIAL CATEGORY
// =====================================================

const matchesSocialCategory = (
  farmerProfile = {},
  eligibility = {}
) => {
  const allowedCategories =
    Array.isArray(
      eligibility?.socialCategories
    )
      ? eligibility.socialCategories
      : [];

  // No social category restriction
  if (
    allowedCategories.length === 0
  ) {
    return true;
  }

  const farmerCategory = normalize(
    farmerProfile?.socialCategory ||
      farmerProfile?.category ||
      ""
  );

  // Restricted scheme requires
  // social category information
  if (!farmerCategory) {
    return false;
  }

  return allowedCategories.some(
    (category) =>
      normalize(category) ===
      farmerCategory
  );
};

// =====================================================
// CHECK SCHEME DEPENDENCIES
// =====================================================

const getRequiredSchemes = (
  scheme
) => {
  const dependencies =
    scheme?.eligibility?.dependencies;

  if (
    !dependencies ||
    !Array.isArray(
      dependencies.requiredSchemes
    )
  ) {
    return [];
  }

  return dependencies.requiredSchemes.filter(
    (item) => normalize(item)
  );
};

// =====================================================
// CHECK DEPENDENCIES
// =====================================================

const matchesDependencies = (
  scheme,
  dependencyResults = {}
) => {
  const requiredSchemes =
    getRequiredSchemes(scheme);

  // No dependency restriction
  if (
    requiredSchemes.length === 0
  ) {
    return true;
  }

  return requiredSchemes.every(
    (requiredScheme) =>
      dependencyResults[
        normalize(requiredScheme)
      ] === true
  );
};

// =====================================================
// ADD REASON
// =====================================================

const addReason = (
  reasons,
  field,
  matched,
  matchedMessage,
  notMatchedMessage
) => {
  reasons.push({
    field,
    status: matched
      ? "matched"
      : "not_matched",
    message: matched
      ? matchedMessage
      : notMatchedMessage,
  });
};

// =====================================================
// CHECK SCHEME ELIGIBILITY
// =====================================================

const checkSchemeEligibility = (
  scheme,
  farmerProfile = {},
  farm = {},
  crop = {},
  dependencyResults = {}
) => {
  const checks = {
    state: true,
    crop: true,
    landHolding: true,
    farmerType: true,
    dependencies: true,
    socialCategory: true,
  };

  const reasons = [];

  // =====================================================
  // FARMER TYPE
  // =====================================================

  const farmerType =
    farmerProfile?.farmerType ||
    farmerProfile?.user?.farmerType ||
    farmerProfile?.type ||
    null;

  checks.farmerType =
    matchesFarmerType(
      farmerType,
      scheme
    );

  const farmerTypes =
    Array.isArray(
      scheme?.eligibility?.farmerTypes
    )
      ? scheme.eligibility.farmerTypes
      : [];

  if (farmerTypes.length > 0) {
    addReason(
      reasons,
      "farmerType",
      checks.farmerType,
      "Farmer type requirement matched",
      "Farmer type requirement is not matched"
    );
  }

  // =====================================================
  // STATE
  // =====================================================

  const farmerState =
    farmerProfile?.state ||
    farmerProfile?.address?.state ||
    farmerProfile?.location?.state ||
    farm?.location?.state ||
    farm?.state ||
    null;

  checks.state = matchesState(
    farmerState,
    scheme
  );

  const schemeStates =
    Array.isArray(
      scheme?.eligibility?.states
    )
      ? scheme.eligibility.states
      : [];

  if (
    schemeStates.length > 0 ||
    normalize(scheme?.level) === "central"
  ) {
    addReason(
      reasons,
      "state",
      checks.state,
      "State requirement matched",
      "State requirement is not matched"
    );
  }

  // =====================================================
  // CROP
  // =====================================================

  checks.crop = matchesCrop(
    crop,
    scheme
  );

  const schemeCrops =
    Array.isArray(
      scheme?.eligibility?.crops
    )
      ? scheme.eligibility.crops
      : [];

  if (schemeCrops.length > 0) {
    addReason(
      reasons,
      "crop",
      checks.crop,
      "Crop requirement matched",
      "Crop requirement is not matched"
    );
  }

  // =====================================================
  // LAND HOLDING
  // =====================================================

  const farmArea = getFarmArea(
    farm
  );

  const landHolding =
    scheme?.eligibility?.landHolding;

  // No land restriction
  if (!landHolding) {
    checks.landHolding = true;
  } else {
    checks.landHolding =
      matchesLandHolding(
        farmArea,
        scheme
      );

    if (checks.landHolding) {
      const schemeUnit = normalize(
        landHolding.unit ||
          farmArea?.unit ||
          "acre"
      );

      const convertedArea =
        convertArea(
          farmArea.value,
          farmArea.unit,
          schemeUnit
        );

      const minLand =
        landHolding.min;

      const maxLand =
        landHolding.max;

      // No specific limits
      if (
        (minLand === null ||
          minLand === undefined) &&
        (maxLand === null ||
          maxLand === undefined)
      ) {
        reasons.push({
          field: "landHolding",
          status: "matched",
          message:
            "No specific land holding limit applies.",
        });
      } else {
        let message =
          `Land holding ${convertedArea.toFixed(
            2
          )} ${schemeUnit}`;

        if (
          minLand !== null &&
          minLand !== undefined
        ) {
          message +=
            ` meets minimum requirement of ${minLand} ${schemeUnit}`;
        }

        if (
          maxLand !== null &&
          maxLand !== undefined
        ) {
          message +=
            ` and is within maximum requirement of ${maxLand} ${schemeUnit}`;
        }

        message += ".";

        reasons.push({
          field: "landHolding",
          status: "matched",
          message,
        });
      }
    } else {
      reasons.push({
        field: "landHolding",
        status: "not_matched",
        message:
          farmArea === null
            ? "Valid farm land area is required for this scheme."
            : "Farm land holding does not meet the scheme requirement.",
      });
    }
  }

  // =====================================================
  // SOCIAL CATEGORY
  // =====================================================

  checks.socialCategory =
    matchesSocialCategory(
      farmerProfile,
      scheme?.eligibility
    );

  const socialCategories =
    Array.isArray(
      scheme?.eligibility?.socialCategories
    )
      ? scheme.eligibility.socialCategories
      : [];

  if (
    socialCategories.length > 0
  ) {
    addReason(
      reasons,
      "socialCategory",
      checks.socialCategory,
      "Social category requirement matched",
      "Social category requirement is not matched"
    );
  }

  // =====================================================
  // SCHEME DEPENDENCIES
  // =====================================================

  const requiredSchemes =
    getRequiredSchemes(scheme);

  if (requiredSchemes.length > 0) {
    checks.dependencies =
      matchesDependencies(
        scheme,
        dependencyResults
      );

    if (checks.dependencies) {
      reasons.push({
        field: "dependencies",
        status: "matched",
        message:
          "Required scheme dependency satisfied",
      });
    } else {
      const missingDependencies =
        requiredSchemes.filter(
          (requiredScheme) =>
            dependencyResults[
              normalize(requiredScheme)
            ] !== true
        );

      reasons.push({
        field: "dependencies",
        status: "not_matched",
        message:
          `Required scheme dependency not satisfied: ${missingDependencies.join(
            ", "
          )}`,
      });
    }
  }

  // =====================================================
  // FINAL ELIGIBILITY
  // =====================================================

  const eligible =
    Object.values(checks).every(
      (value) => value === true
    );

  return {
    status: eligible
      ? "eligible"
      : "not_eligible",

    eligible,

    checks,

    reasons,

    summary: {
      state: checks.state,
      crop: checks.crop,
      landHolding: checks.landHolding,
      farmerType: checks.farmerType,
      socialCategory:
        checks.socialCategory,
      dependencies:
        checks.dependencies,
    },
  };
};

// =====================================================
// GET ELIGIBLE GOVERNMENT SCHEMES
// =====================================================

const getEligibleGovernmentSchemes =
  async (
    farmerProfile = {},
    farm = {},
    crop = {}
  ) => {
    // Resolve crop master data so crop category
    // is available for scheme eligibility matching.
    let resolvedCrop = crop;

    if (
      typeof crop === "string" &&
      crop.trim()
    ) {
      const normalizedCrop =
        normalize(crop);

      const cropFromDatabase =
        await Crop.findOne({
          $or: [
            {
              name: new RegExp(
                `^${normalizedCrop}$`,
                "i"
              ),
            },
            {
              localNames: {
                $elemMatch: {
                  $regex: `^${normalizedCrop}$`,
                  $options: "i",
                },
              },
            },
          ],
          isActive: true,
        }).lean();

      if (cropFromDatabase) {
        resolvedCrop =
          cropFromDatabase;
      }
    }

    const schemes =
      await GovernmentScheme.find({
        isActive: true,
      }).lean();

    // ===================================================
    // STEP 1
    // BASE ELIGIBILITY
    // Used for resolving dependencies.
    // ===================================================

    const baseResults = {};

    for (
      const scheme of schemes
    ) {
      const result =
        checkSchemeEligibility(
          scheme,
          farmerProfile,
          farm,
          resolvedCrop,
          {}
        );

      baseResults[
        normalize(scheme.shortName)
      ] = result.eligible;
    }

    // ===================================================
    // STEP 2
    // FINAL ELIGIBILITY
    // ===================================================

    const evaluations =
      schemes.map((scheme) => {
        const result =
          checkSchemeEligibility(
            scheme,
            farmerProfile,
            farm,
            resolvedCrop,
            baseResults
          );

        return {
          // Existing scheme fields retained
          // for backward compatibility.
          ...scheme,

          // Standardized scheme object
          scheme: {
            id: scheme._id,
            name: scheme.name,
            shortName:
              scheme.shortName,
            description:
              scheme.description,
            level: scheme.level,
            state: scheme.state,
            category:
              scheme.category,
            benefits:
              scheme.benefits,
            documentsRequired:
              scheme.documentsRequired,
            application:
              scheme.application,
            source:
              scheme.source,
            lastVerified:
              scheme.lastVerified,
          },

          // Standardized eligibility object
          eligibility: {
            status:
              result.status,
            eligible:
              result.eligible,
            checks:
              result.checks,
            reasons:
              result.reasons,
            summary:
              result.summary,
          },
        };
      });

    return evaluations;
  };

// =====================================================
// EXPORT
// =====================================================

module.exports = {
  checkSchemeEligibility,
  getEligibleGovernmentSchemes,
};