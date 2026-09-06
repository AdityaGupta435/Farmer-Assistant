const Pest = require("../models/Pest");

/*
========================================
GET ALL PESTS
========================================
*/

const getAllPests = async (req, res) => {
  try {
    const { crop } = req.query;

    const filter = {
      isActive: true,
    };

    if (crop) {
      filter.crop = {
        $regex: `^${crop}$`,
        $options: "i",
      };
    }

    const pests = await Pest.find(filter)
      .sort({
        crop: 1,
        pestName: 1,
      })
      .lean();

    return res.status(200).json({
      success: true,
      count: pests.length,
      data: pests,
    });
  } catch (error) {
    console.error("Get pests error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch pest information.",
    });
  }
};

/*
========================================
GET SINGLE PEST
========================================
*/

const getPestById = async (req, res) => {
  try {
    const { id } = req.params;

    const pest = await Pest.findOne({
      _id: id,
      isActive: true,
    }).lean();

    if (!pest) {
      return res.status(404).json({
        success: false,
        message: "Pest information not found.",
      });
    }

    return res.status(200).json({
      success: true,
      data: pest,
    });
  } catch (error) {
    console.error("Get pest error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch pest information.",
    });
  }
};

module.exports = {
  getAllPests,
  getPestById,
};