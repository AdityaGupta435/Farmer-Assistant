const User = require("../models/User");
const Farm = require("../models/Farm");

/*
 * ---------------------------------------------------------
 * Helper: check whether authenticated user can access farmer
 * ---------------------------------------------------------
 */

const canAccessFarmer = (req, farmerId) => {
  return (
    req.user?.role === "admin" ||
    req.user?.userId === farmerId
  );
};

/*
 * ---------------------------------------------------------
 * Create Farmer
 * ---------------------------------------------------------
 */

const createFarmer = async (req, res) => {
  try {
    const {
      name,
      phone,
      password,
      language,
    } = req.body;

    if (!name || !phone || !password) {
      return res.status(400).json({
        success: false,
        message:
          "Name, phone and password are required",
      });
    }

    const existingFarmer =
      await User.findOne({ phone });

    if (existingFarmer) {
      return res.status(409).json({
        success: false,
        message:
          "Farmer with this phone number already exists",
      });
    }

    const farmer = await User.create({
      name: name.trim(),
      phone: phone.trim(),
      password,
      language: language || "hi",
      role: "farmer",
    });

    const farmerData = {
      _id: farmer._id,
      name: farmer.name,
      phone: farmer.phone,
      language: farmer.language,
      role: farmer.role,
      createdAt: farmer.createdAt,
      updatedAt: farmer.updatedAt,
    };

    return res.status(201).json({
      success: true,
      message: "Farmer registered successfully",
      data: farmerData,
    });
  } catch (error) {
    console.error(
      "Create farmer error:",
      error
    );

    return res.status(500).json({
      success: false,
      message: "Unable to register farmer",
    });
  }
};

/*
 * ---------------------------------------------------------
 * Get Farmer By ID
 * ---------------------------------------------------------
 */

const getFarmerById = async (req, res) => {
  try {
    const farmerId = req.params.id;

    if (!canAccessFarmer(req, farmerId)) {
      return res.status(403).json({
        success: false,
        message:
          "You are not allowed to access this farmer",
      });
    }

    const farmer = await User.findOne({
      _id: farmerId,
      role: "farmer",
    }).select(
      "name phone language role createdAt updatedAt"
    );

    if (!farmer) {
      return res.status(404).json({
        success: false,
        message: "Farmer not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: farmer,
    });
  } catch (error) {
    console.error(
      "Get farmer error:",
      error
    );

    return res.status(500).json({
      success: false,
      message: "Unable to get farmer",
    });
  }
};

/*
 * ---------------------------------------------------------
 * Update Farmer Profile
 * ---------------------------------------------------------
 */

const updateFarmer = async (req, res) => {
  try {
    const farmerId = req.params.id;

    if (!canAccessFarmer(req, farmerId)) {
      return res.status(403).json({
        success: false,
        message:
          "You are not allowed to update this farmer",
      });
    }

    const {
      name,
      phone,
      language,
    } = req.body;

    if (
      name === undefined &&
      phone === undefined &&
      language === undefined
    ) {
      return res.status(400).json({
        success: false,
        message:
          "At least one profile field is required",
      });
    }

    if (
      language !== undefined &&
      !["hi", "en"].includes(language)
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Language must be hi or en",
      });
    }

    const farmer =
      await User.findOne({
        _id: farmerId,
        role: "farmer",
      });

    if (!farmer) {
      return res.status(404).json({
        success: false,
        message: "Farmer not found",
      });
    }

    if (name !== undefined) {
      const normalizedName =
        String(name).trim();

      if (!normalizedName) {
        return res.status(400).json({
          success: false,
          message:
            "Farmer name cannot be empty",
        });
      }

      farmer.name = normalizedName;
    }

    if (phone !== undefined) {
      const normalizedPhone =
        String(phone).trim();

      if (!normalizedPhone) {
        return res.status(400).json({
          success: false,
          message:
            "Phone number cannot be empty",
        });
      }

      if (
        normalizedPhone !== farmer.phone
      ) {
        const existingUser =
          await User.findOne({
            phone: normalizedPhone,
            _id: {
              $ne: farmerId,
            },
          });

        if (existingUser) {
          return res.status(409).json({
            success: false,
            message:
              "This phone number is already registered",
          });
        }

        farmer.phone =
          normalizedPhone;
      }
    }

    if (language !== undefined) {
      farmer.language = language;
    }

    await farmer.save();

    const farmerData = {
      _id: farmer._id,
      name: farmer.name,
      phone: farmer.phone,
      language: farmer.language,
      role: farmer.role,
      createdAt: farmer.createdAt,
      updatedAt: farmer.updatedAt,
    };

    return res.status(200).json({
      success: true,
      message:
        "Farmer profile updated successfully",
      data: farmerData,
    });
  } catch (error) {
    console.error(
      "Update farmer error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Unable to update farmer profile",
    });
  }
};

/*
 * ---------------------------------------------------------
 * Farmer Dashboard
 * ---------------------------------------------------------
 */

const getFarmerDashboard = async (req, res) => {
  try {
    const farmerId = req.params.id;

    if (!canAccessFarmer(req, farmerId)) {
      return res.status(403).json({
        success: false,
        message:
          "You are not allowed to access this farmer",
      });
    }

    const farmer =
      await User.findOne({
        _id: farmerId,
        role: "farmer",
      }).select(
        "name phone language role createdAt updatedAt"
      );

    if (!farmer) {
      return res.status(404).json({
        success: false,
        message: "Farmer not found",
      });
    }

    const farms =
      await Farm.find({
        farmer: farmer._id,
      }).sort({
        createdAt: -1,
      });

    const totalAreaInAcres =
      farms.reduce(
        (total, farm) => {
          const value =
            Number(
              farm.area?.value || 0
            );

          const unit =
            farm.area?.unit || "acre";

          if (unit === "hectare") {
            return (
              total +
              value *
                2.4710538147
            );
          }

          return total + value;
        },
        0
      );

    return res.status(200).json({
      success: true,
      data: {
        farmer,

        summary: {
          totalFarms: farms.length,

          totalArea:
            Number(
              totalAreaInAcres.toFixed(4)
            ),

          areaUnit: "acre",
        },

        farms,
      },
    });
  } catch (error) {
    console.error(
      "Get farmer dashboard error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Unable to get farmer dashboard",
    });
  }
};

module.exports = {
  createFarmer,
  getFarmerById,
  updateFarmer,
  getFarmerDashboard,
};