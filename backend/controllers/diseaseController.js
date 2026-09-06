const Disease = require("../models/Disease");


// -----------------------------------------
// Get All Diseases
// -----------------------------------------

const getDiseases = async (req, res) => {
  try {
    const filter = {
      isActive: true,
    };

    if (req.query.crop) {
      filter.crop = new RegExp(
        `^${req.query.crop}$`,
        "i"
      );
    }

    const diseases = await Disease.find(filter)
      .sort({
        crop: 1,
        diseaseName: 1,
      });

    return res.status(200).json({
      success: true,
      count: diseases.length,
      data: diseases,
    });

  } catch (error) {
    console.error(
      "Get diseases error:",
      error
    );

    return res.status(500).json({
      success: false,
      message: "Failed to fetch diseases",
    });
  }
};


// -----------------------------------------
// Get Disease By ID
// -----------------------------------------

const getDiseaseById = async (req, res) => {
  try {
    const disease =
      await Disease.findOne({
        _id: req.params.id,
        isActive: true,
      });

    if (!disease) {
      return res.status(404).json({
        success: false,
        message: "Disease not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: disease,
    });

  } catch (error) {
    console.error(
      "Get disease error:",
      error
    );

    return res.status(500).json({
      success: false,
      message: "Failed to fetch disease",
    });
  }
};


module.exports = {
  getDiseases,
  getDiseaseById,
};