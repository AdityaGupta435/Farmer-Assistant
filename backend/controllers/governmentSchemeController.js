const mongoose = require("mongoose");
const GovernmentScheme = require("../models/GovernmentScheme");

const {
  getEligibleGovernmentSchemes,
} = require("../services/governmentSchemeService");


// =====================================================
// GET ALL GOVERNMENT SCHEMES
// GET /api/government-schemes
// =====================================================

const getGovernmentSchemes = async (req, res) => {
  try {
    const {
      category,
      level,
      state,
      active,
    } = req.query;

    const filter = {};

    // -----------------------------------------------
    // Category filter
    // -----------------------------------------------

    if (category) {
      filter.category = category;
    }

    // -----------------------------------------------
    // Level filter
    // -----------------------------------------------

    if (level) {
      filter.level = level;
    }

    // -----------------------------------------------
    // State filter
    // -----------------------------------------------

    if (state) {
      filter.$or = [
        {
          level: "central",
        },
        {
          state: state,
        },
        {
          "eligibility.states": {
            $in: [state],
          },
        },
        {
          "eligibility.states": {
            $in: [
              "All States and Union Territories",
              "Participating States and Union Territories",
            ],
          },
        },
      ];
    }

    // -----------------------------------------------
    // Active filter
    // -----------------------------------------------

    if (active !== undefined) {
      if (
        active !== "true" &&
        active !== "false"
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Active must be true or false",
        });
      }

      filter.isActive =
        active === "true";
    }

    const schemes =
      await GovernmentScheme.find(filter)
        .sort({
          name: 1,
        })
        .lean();

    return res.status(200).json({
      success: true,
      count: schemes.length,
      schemes,
    });
  } catch (error) {
    console.error(
      "Get government schemes error:",
      error.message,
    );

    return res.status(500).json({
      success: false,
      message:
        "Failed to fetch government schemes",
    });
  }
};


// =====================================================
// GET SINGLE GOVERNMENT SCHEME
// GET /api/government-schemes/:id
// =====================================================

const getGovernmentSchemeById = async (
  req,
  res
) => {
  try {
    const { id } = req.params;

    // -----------------------------------------------
    // Validate ObjectId
    // -----------------------------------------------

    if (
      !mongoose.Types.ObjectId.isValid(id)
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Invalid scheme ID",
      });
    }

    // -----------------------------------------------
    // Fetch scheme
    // -----------------------------------------------

    const scheme =
      await GovernmentScheme.findById(id)
        .lean();

    if (!scheme) {
      return res.status(404).json({
        success: false,
        message:
          "Government scheme not found",
      });
    }

    // -----------------------------------------------
    // Standardized response
    // -----------------------------------------------

    return res.status(200).json({
      success: true,

      scheme: {
        id: scheme._id,

        name:
          scheme.name,

        shortName:
          scheme.shortName,

        description:
          scheme.description,

        level:
          scheme.level,

        state:
          scheme.state,

        category:
          scheme.category,

        benefits:
          scheme.benefits,

        eligibility:
          scheme.eligibility,

        documentsRequired:
          scheme.documentsRequired,

        application:
          scheme.application,

        source:
          scheme.source,

        lastVerified:
          scheme.lastVerified,

        isActive:
          scheme.isActive,
      },
    });

  } catch (error) {
    console.error(
      "Get government scheme error:",
      error.message
    );

    return res.status(500).json({
      success: false,
      message:
        "Failed to fetch government scheme",
    });
  }
};

// =====================================================
// GET ELIGIBLE GOVERNMENT SCHEMES
// GET /api/government-schemes/eligible
// =====================================================

const getEligibleSchemes = async (
  req,
  res,
) => {
  try {
    const {
      state,
      farmerType,
      socialCategory,
      landArea,
      landAreaUnit,
      crop,
      category,
    } = req.query;

    // -----------------------------------------------
    // Validate land area
    // -----------------------------------------------

    let parsedLandArea = null;

    if (
      landArea !== undefined &&
      landArea !== null &&
      landArea !== ""
    ) {
      parsedLandArea = Number(landArea);

      if (
        !Number.isFinite(parsedLandArea) ||
        parsedLandArea < 0
      ) {
        return res.status(400).json({
          success: false,
          message:
            "landArea must be a valid non-negative number",
        });
      }
    }

    // -----------------------------------------------
    // Validate land area unit
    // -----------------------------------------------

    let normalizedLandAreaUnit = "acre";

    if (
      landAreaUnit !== undefined &&
      landAreaUnit !== null &&
      landAreaUnit !== ""
    ) {
      normalizedLandAreaUnit =
        String(landAreaUnit)
          .trim()
          .toLowerCase();

      if (
        ![
          "acre",
          "hectare",
        ].includes(normalizedLandAreaUnit)
      ) {
        return res.status(400).json({
          success: false,
          message:
            "landAreaUnit must be acre or hectare",
        });
      }
    }

    // -----------------------------------------------
    // Farmer profile
    // -----------------------------------------------

    const farmer = {
      state: state || "",
      farmerType: farmerType || "",
      socialCategory:
        socialCategory || "",
    };

    // -----------------------------------------------
    // Farm data
    // -----------------------------------------------

    const farm = {
      location: {
        state: state || "",
      },

      area:
        parsedLandArea !== null
          ? {
              value: parsedLandArea,
              unit:
                normalizedLandAreaUnit,
            }
          : null,
    };

    // -----------------------------------------------
    // Crop data
    // -----------------------------------------------

    const cropData =
      crop || null;

    // -----------------------------------------------
    // Get all scheme evaluations
    // -----------------------------------------------

    const evaluations =
      await getEligibleGovernmentSchemes(
        farmer,
        farm,
        cropData
      );

    // -----------------------------------------------
    // Category filter
    // -----------------------------------------------

    let filteredEvaluations =
      evaluations;

    if (
      category !== undefined &&
      category !== null &&
      String(category).trim() !== ""
    ) {
      const normalizedCategory =
        String(category)
          .trim()
          .toLowerCase();

      filteredEvaluations =
        evaluations.filter(
          (item) =>
            String(
              item?.category || ""
            )
              .trim()
              .toLowerCase() ===
            normalizedCategory
        );
    }

    // -----------------------------------------------
    // Separate eligible schemes
    // -----------------------------------------------

    const eligibleSchemes =
      filteredEvaluations.filter(
        (item) =>
          item?.eligibility?.eligible ===
          true
      );

    // -----------------------------------------------
    // Separate not eligible schemes
    // -----------------------------------------------

    const notEligibleSchemes =
      filteredEvaluations.filter(
        (item) =>
          item?.eligibility?.eligible ===
          false
      );

    // -----------------------------------------------
    // Response
    // -----------------------------------------------

    return res.status(200).json({
      success: true,

      count:
        eligibleSchemes.length,

      totalEvaluated:
        filteredEvaluations.length,

      schemes:
        eligibleSchemes,

      notEligible:
        notEligibleSchemes,
    });

  } catch (error) {
    console.error(
      "Get eligible government schemes error:",
      error.message
    );

    return res.status(500).json({
      success: false,
      message:
        "Failed to find eligible government schemes",
    });
  }
};


module.exports = {
  getGovernmentSchemes,
  getGovernmentSchemeById,
  getEligibleSchemes,
};