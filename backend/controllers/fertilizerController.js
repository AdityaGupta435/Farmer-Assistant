const Fertilizer = require("../models/Fertilizer");

// Get all active fertilizers
const getFertilizers = async (req, res) => {
  try {
    const fertilizers = await Fertilizer.find({
      isActive: true,
    }).sort({ name: 1 });

    res.status(200).json({
      success: true,
      count: fertilizers.length,
      data: fertilizers,
    });
  } catch (error) {
    console.error("Get fertilizers error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch fertilizers",
    });
  }
};


// Get fertilizer by ID
const getFertilizerById = async (req, res) => {
  try {
    const fertilizer = await Fertilizer.findOne({
      _id: req.params.id,
      isActive: true,
    });

    if (!fertilizer) {
      return res.status(404).json({
        success: false,
        message: "Fertilizer not found",
      });
    }

    res.status(200).json({
      success: true,
      data: fertilizer,
    });
  } catch (error) {
    console.error("Get fertilizer error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch fertilizer",
    });
  }
};


module.exports = {
  getFertilizers,
  getFertilizerById,
};