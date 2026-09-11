const User = require("../models/User");
const Farm = require("../models/Farm");
const FarmCrop = require("../models/FarmCrop");

const {
  getEligibleGovernmentSchemes,
} = require("../services/governmentSchemeService");


// =====================================================
// GET MY ELIGIBLE GOVERNMENT SCHEMES
// GET /api/government-schemes/my-eligible
// =====================================================

const getMyEligibleSchemes = async (req, res) => {
  try {

    // -------------------------------------------------
    // 1. AUTHENTICATION
    // -------------------------------------------------

    const userId = req.user?.userId;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }


    // -------------------------------------------------
    // 2. GET FARMER
    // -------------------------------------------------

    const farmer = await User.findById(userId)
      .select("-password")
      .lean();

    if (!farmer) {
      return res.status(404).json({
        success: false,
        message: "Farmer not found",
      });
    }


    // -------------------------------------------------
    // 3. GET FARMER FARMS
    // -------------------------------------------------

    const farms = await Farm.find({
      farmer: userId,
    })
      .lean();

    if (farms.length === 0) {
      return res.status(200).json({
        success: true,
        count: 0,
        totalEligible: 0,
        farms: [],
        message: "No farm found for this farmer",
      });
    }


    // -------------------------------------------------
    // 4. PROCESS EACH FARM
    // -------------------------------------------------

    const farmResults = [];

    for (const farm of farms) {

      // -----------------------------------------------
      // Get active/planned crops of current farm
      // -----------------------------------------------

      const farmCrops = await FarmCrop.find({
        farm: farm._id,

        status: {
          $in: [
            "planned",
            "growing",
          ],
        },
      })
        .populate(
          "crop",
          "name localNames category"
        )
        .lean();


      const cropResults = [];


      // -----------------------------------------------
      // Process each crop
      // -----------------------------------------------

      for (const farmCrop of farmCrops) {

        if (!farmCrop.crop) {
          continue;
        }


        // Complete crop object
        const cropData = {
          _id: farmCrop.crop._id,
          name: farmCrop.crop.name,
          localNames:
            farmCrop.crop.localNames || [],
          category:
            farmCrop.crop.category,
        };


        // ---------------------------------------------
        // Evaluate schemes
        // ---------------------------------------------

        const evaluatedSchemes =
          await getEligibleGovernmentSchemes(
            farmer,
            farm,
            cropData
          );


        // ---------------------------------------------
        // Only eligible schemes
        // ---------------------------------------------

        const eligibleSchemes =
          evaluatedSchemes.filter(
            (scheme) =>
              scheme?.eligibility?.eligible === true
          );


        // ---------------------------------------------
        // Crop result
        // ---------------------------------------------

        cropResults.push({
          farmCropId: farmCrop._id,

          crop: {
            id: farmCrop.crop._id,
            name: farmCrop.crop.name,
            localNames:
              farmCrop.crop.localNames || [],
            category:
              farmCrop.crop.category,
          },

          season:
            farmCrop.season || null,

          count:
            eligibleSchemes.length,

          schemes:
            eligibleSchemes,
        });
      }


      // ------------------------------------------------
      // Calculate farm-level count
      // ------------------------------------------------

      const eligibleSchemeCount =
  cropResults.reduce(
    (total, crop) =>
      total + crop.count,
    0
  );


      // ------------------------------------------------
      // Farm result
      // ------------------------------------------------

      farmResults.push({
        farm: {
          id: farm._id,

          name:
            farm.farmName || "",

          area:
            farm.area || null,

          soilType:
            farm.soilType || null,

          waterSource:
            farm.waterSource || null,

          location:
            farm.location || null,
        },

        eligibleSchemeCount,

        crops: cropResults,
      });
    }


    // =================================================
    // UNIQUE SCHEME COUNT
    // =================================================

    const uniqueSchemeIds = new Set();

    let totalEligible = 0;


    for (const farmResult of farmResults) {

      for (
        const cropResult
        of farmResult.crops
      ) {

        totalEligible +=
          cropResult.schemes.length;


        for (
          const scheme
          of cropResult.schemes
        ) {

          const schemeId =
            scheme?.scheme?.id ||
            scheme?._id;

          if (!schemeId) {
            continue;
          }

          uniqueSchemeIds.add(
            String(schemeId)
          );
        }
      }
    }


    // =================================================
    // FINAL RESPONSE
    // =================================================

    return res.status(200).json({
      success: true,

      // Unique schemes available
      count:
        uniqueSchemeIds.size,

      // Total eligible scheme-crop combinations
      totalEligible,

      farms: farmResults,
    });

  } catch (error) {

    console.error(
      "Get my eligible government schemes error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Failed to load eligible government schemes",
    });
  }
};


module.exports = {
  getMyEligibleSchemes,
};