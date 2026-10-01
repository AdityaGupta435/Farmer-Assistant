const mongoose = require("mongoose");
const CropModel = require("../models/Crop");

// =====================================================
// GET ALL / SEARCH ACTIVE CROPS
// GET /api/crops
// GET /api/crops?search=tomato
// GET /api/crops?category=vegetable
// GET /api/crops?page=1&limit=20
// =====================================================

const getAllCrops = async (req, res) => {
  try {
    const {
      search = "",
      category = "",
      page = 1,
      limit = 20,
    } = req.query;

    // ---------------------------------------------
    // Pagination
    // ---------------------------------------------

    const currentPage = Math.max(
      Number.parseInt(page, 10) || 1,
      1
    );

    const requestedLimit =
      Number.parseInt(limit, 10) || 20;

    const currentLimit = Math.min(
      Math.max(requestedLimit, 1),
      50
    );

    // ---------------------------------------------
    // Build query
    // ---------------------------------------------

    const query = {
      isActive: true,
    };

    // ---------------------------------------------
    // Search crop name / local names
    // ---------------------------------------------

    const cleanSearch = String(search).trim();

    if (cleanSearch) {
      query.$or = [
        {
          name: {
            $regex: cleanSearch,
            $options: "i",
          },
        },
        {
          localNames: {
            $regex: cleanSearch,
            $options: "i",
          },
        },
      ];
    }

    // ---------------------------------------------
    // Category filter
    // ---------------------------------------------

    const cleanCategory = String(category).trim();

    if (cleanCategory) {
      query.category = cleanCategory;
    }

    // ---------------------------------------------
    // Count
    // ---------------------------------------------

    const totalCrops =
      await CropModel.countDocuments(query);

    // ---------------------------------------------
    // Pagination calculation
    // ---------------------------------------------

    const totalPages =
      Math.ceil(totalCrops / currentLimit);

    const skip =
      (currentPage - 1) * currentLimit;

    // ---------------------------------------------
    // Fetch crops
    // ---------------------------------------------

    const crops =
      await CropModel.find(query)
        .sort({
          name: 1,
        })
        .skip(skip)
        .limit(currentLimit)
        .lean();

    // ---------------------------------------------
    // Response
    // ---------------------------------------------

    return res.status(200).json({
      success: true,

      count: crops.length,

      total: totalCrops,

      pagination: {
        page: currentPage,
        limit: currentLimit,
        totalPages,

        hasNextPage:
          currentPage < totalPages,

        hasPreviousPage:
          currentPage > 1 &&
          totalCrops > 0,
      },

      data: crops,
    });
  } catch (error) {
    console.error(
      "Get crops error:",
      error
    );

    return res.status(500).json({
      success: false,
      message: "Unable to get crops",
    });
  }
};

// =====================================================
// GET CROP BY ID
// GET /api/crops/:id
// =====================================================

const getCropById = async (req, res) => {
  try {
    const { id } = req.params;

    // ---------------------------------------------
    // Validate MongoDB ObjectId
    // ---------------------------------------------

    if (
      !mongoose.Types.ObjectId.isValid(id)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid crop ID",
      });
    }

    // ---------------------------------------------
    // Find active crop
    // ---------------------------------------------

    const crop =
      await CropModel.findOne({
        _id: id,
        isActive: true,
      }).lean();

    // ---------------------------------------------
    // Not found
    // ---------------------------------------------

    if (!crop) {
      return res.status(404).json({
        success: false,
        message: "Crop not found",
      });
    }

    // ---------------------------------------------
    // Success
    // ---------------------------------------------

    return res.status(200).json({
      success: true,
      data: crop,
    });
  } catch (error) {
    console.error(
      "Get crop error:",
      error
    );

    return res.status(500).json({
      success: false,
      message: "Unable to get crop",
    });
  }
};

module.exports = {
  getAllCrops,
  getCropById,
};