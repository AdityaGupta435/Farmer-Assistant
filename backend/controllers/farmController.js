const mongoose = require("mongoose");
const Farm = require("../models/Farm");
const User = require("../models/User");

/*
 * ---------------------------------------------------------
 * Helper: check farmer access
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
 * Helper: check farm ownership
 * ---------------------------------------------------------
 */

const canAccessFarm = (req, farm) => {
    if (req.user?.role === "admin") {
        return true;
    }

    return (
        farm.farmer?.toString() ===
        req.user?.userId
    );
};

/*
 * ---------------------------------------------------------
 * Helper: validate ObjectId
 * ---------------------------------------------------------
 */

const isValidObjectId = (id) => {
    return mongoose.Types.ObjectId.isValid(id);
};

/*
 * ---------------------------------------------------------
 * Helper: validate location
 * ---------------------------------------------------------
 */

const validateLocation = (location) => {
    if (!location) {
        return null;
    }

    if (
        location.latitude !== undefined &&
        location.latitude !== null
    ) {
        const latitude = Number(
            location.latitude
        );

        if (
            !Number.isFinite(latitude) ||
            latitude < -90 ||
            latitude > 90
        ) {
            return "Invalid latitude";
        }
    }

    if (
        location.longitude !== undefined &&
        location.longitude !== null
    ) {
        const longitude = Number(
            location.longitude
        );

        if (
            !Number.isFinite(longitude) ||
            longitude < -180 ||
            longitude > 180
        ) {
            return "Invalid longitude";
        }
    }

    return null;
};

/*
 * ---------------------------------------------------------
 * Create Farm
 * ---------------------------------------------------------
 */

const createFarm = async (req, res) => {
    try {
        const {
            farmerId,
            farmName,
            area,
            unit,
            soilType,
            waterSource,
            location
        } = req.body;

        if (
            !farmerId ||
            !farmName ||
            area === undefined
        ) {
            return res.status(400).json({
                success: false,
                message:
                    "Farmer ID, farm name and area are required"
            });
        }

        if (!isValidObjectId(farmerId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid farmer ID"
            });
        }

        /*
         * A farmer can create only his own farm.
         * Admin can create for any farmer.
         */

        if (
            !canAccessFarmer(
                req,
                farmerId
            )
        ) {
            return res.status(403).json({
                success: false,
                message:
                    "You are not allowed to create a farm for this farmer"
            });
        }

        const normalizedFarmName =
            String(farmName).trim();

        if (!normalizedFarmName) {
            return res.status(400).json({
                success: false,
                message:
                    "Farm name cannot be empty"
            });
        }

        const numericArea =
            Number(area);

        if (
            !Number.isFinite(
                numericArea
            ) ||
            numericArea <= 0
        ) {
            return res.status(400).json({
                success: false,
                message:
                    "Farm area must be greater than 0"
            });
        }

        const normalizedUnit =
            unit || "acre";

        if (
            !["acre", "hectare"].includes(
                normalizedUnit
            )
        ) {
            return res.status(400).json({
                success: false,
                message:
                    "Farm area unit must be acre or hectare"
            });
        }

        if (
            waterSource !== undefined &&
            waterSource !== null &&
            ![
                "rain",
                "borewell",
                "well",
                "canal",
                "river",
                "other"
            ].includes(waterSource)
        ) {
            return res.status(400).json({
                success: false,
                message:
                    "Invalid water source"
            });
        }

        const locationError =
            validateLocation(
                location
            );

        if (locationError) {
            return res.status(400).json({
                success: false,
                message: locationError
            });
        }

        const farmer =
            await User.findOne({
                _id: farmerId,
                role: "farmer"
            });

        if (!farmer) {
            return res.status(404).json({
                success: false,
                message:
                    "Farmer not found"
            });
        }

        const farm =
            await Farm.create({
                farmer: farmerId,
                farmName:
                    normalizedFarmName,
                area: {
                    value: numericArea,
                    unit: normalizedUnit
                },
                soilType:
                    soilType
                        ? String(
                            soilType
                        ).trim()
                        : undefined,
                waterSource,
                location
            });

        return res.status(201).json({
            success: true,
            message:
                "Farm created successfully",
            data: farm
        });
    } catch (error) {
        console.error(
            "Create farm error:",
            error
        );

        return res.status(500).json({
            success: false,
            message:
                "Unable to create farm"
        });
    }
};

/*
 * ---------------------------------------------------------
 * Get Farm By ID
 * ---------------------------------------------------------
 */

const getFarmById = async (
    req,
    res
) => {
    try {
        const farmId =
            req.params.id;

        if (!isValidObjectId(farmId)) {
            return res.status(400).json({
                success: false,
                message:
                    "Invalid farm ID"
            });
        }

        const farm =
            await Farm.findById(
                farmId
            ).populate(
                "farmer",
                "name phone language role"
            );

        if (!farm) {
            return res.status(404).json({
                success: false,
                message:
                    "Farm not found"
            });
        }

        const farmerId =
            farm.farmer?._id?.toString();

        if (
            !canAccessFarmer(
                req,
                farmerId
            )
        ) {
            return res.status(403).json({
                success: false,
                message:
                    "You are not allowed to access this farm"
            });
        }

        return res.status(200).json({
            success: true,
            data: farm
        });
    } catch (error) {
        console.error(
            "Get farm error:",
            error
        );

        return res.status(500).json({
            success: false,
            message:
                "Unable to get farm"
        });
    }
};

/*
 * ---------------------------------------------------------
 * Get Farms By Farmer
 * ---------------------------------------------------------
 */

const getFarmsByFarmer = async (
    req,
    res
) => {
    try {
        const farmerId =
            req.params.farmerId;

        if (!isValidObjectId(farmerId)) {
            return res.status(400).json({
                success: false,
                message:
                    "Invalid farmer ID"
            });
        }

        if (
            !canAccessFarmer(
                req,
                farmerId
            )
        ) {
            return res.status(403).json({
                success: false,
                message:
                    "You are not allowed to access these farms"
            });
        }

        const farmer =
            await User.findOne({
                _id: farmerId,
                role: "farmer"
            });

        if (!farmer) {
            return res.status(404).json({
                success: false,
                message:
                    "Farmer not found"
            });
        }

        const farms =
            await Farm.find({
                farmer: farmerId
            }).sort({
                createdAt: -1
            });

        return res.status(200).json({
            success: true,
            count: farms.length,
            data: farms
        });
    } catch (error) {
        console.error(
            "Get farmer farms error:",
            error
        );

        return res.status(500).json({
            success: false,
            message:
                "Unable to get farms"
        });
    }
};

/*
 * ---------------------------------------------------------
 * Update Farm
 * ---------------------------------------------------------
 */

const updateFarm = async (
    req,
    res
) => {
    try {
        const farmId =
            req.params.id;

        if (!isValidObjectId(farmId)) {
            return res.status(400).json({
                success: false,
                message:
                    "Invalid farm ID"
            });
        }

        const farm =
            await Farm.findById(
                farmId
            );

        if (!farm) {
            return res.status(404).json({
                success: false,
                message:
                    "Farm not found"
            });
        }

        if (
            !canAccessFarm(
                req,
                farm
            )
        ) {
            return res.status(403).json({
                success: false,
                message:
                    "You are not allowed to update this farm"
            });
        }

        const {
            farmName,
            area,
            unit,
            soilType,
            waterSource,
            location
        } = req.body;

        /*
         * Farm Name
         */

        if (
            farmName !== undefined
        ) {
            const normalizedFarmName =
                String(
                    farmName
                ).trim();

            if (!normalizedFarmName) {
                return res.status(400).json({
                    success: false,
                    message:
                        "Farm name cannot be empty"
                });
            }

            farm.farmName =
                normalizedFarmName;
        }

        /*
         * Area
         */

        if (
            area !== undefined
        ) {
            const numericArea =
                Number(area);

            if (
                !Number.isFinite(
                    numericArea
                ) ||
                numericArea <= 0
            ) {
                return res.status(400).json({
                    success: false,
                    message:
                        "Farm area must be greater than 0"
                });
            }

            farm.area.value =
                numericArea;
        }

        /*
         * Unit
         */

        if (
            unit !== undefined
        ) {
            if (
                ![
                    "acre",
                    "hectare"
                ].includes(unit)
            ) {
                return res.status(400).json({
                    success: false,
                    message:
                        "Farm area unit must be acre or hectare"
                });
            }

            farm.area.unit =
                unit;
        }

        /*
         * Soil Type
         */

        if (
            soilType !== undefined
        ) {
            farm.soilType =
                String(
                    soilType
                ).trim();
        }

        /*
         * Water Source
         */

        if (
            waterSource !== undefined
        ) {
            if (
                ![
                    "rain",
                    "borewell",
                    "well",
                    "canal",
                    "river",
                    "other"
                ].includes(
                    waterSource
                )
            ) {
                return res.status(400).json({
                    success: false,
                    message:
                        "Invalid water source"
                });
            }

            farm.waterSource =
                waterSource;
        }

        /*
         * Location
         */

        if (
            location !== undefined
        ) {
            const locationError =
                validateLocation(
                    location
                );

            if (locationError) {
                return res.status(400).json({
                    success: false,
                    message:
                        locationError
                });
            }

            const currentLocation =
                farm.location
                    ? farm.location.toObject()
                    : {};

            farm.location = {
                ...currentLocation,
                ...location
            };
        }

        await farm.save();

        return res.status(200).json({
            success: true,
            message:
                "Farm updated successfully",
            data: farm
        });
    } catch (error) {
        console.error(
            "Update farm error:",
            error
        );

        return res.status(500).json({
            success: false,
            message:
                "Unable to update farm"
        });
    }
};

/*
 * ---------------------------------------------------------
 * Delete Farm
 * ---------------------------------------------------------
 */

const deleteFarm = async (
    req,
    res
) => {
    try {
        const farmId =
            req.params.id;

        if (!isValidObjectId(farmId)) {
            return res.status(400).json({
                success: false,
                message:
                    "Invalid farm ID"
            });
        }

        const farm =
            await Farm.findById(
                farmId
            );

        if (!farm) {
            return res.status(404).json({
                success: false,
                message:
                    "Farm not found"
            });
        }

        if (
            !canAccessFarm(
                req,
                farm
            )
        ) {
            return res.status(403).json({
                success: false,
                message:
                    "You are not allowed to delete this farm"
            });
        }

        await Farm.findByIdAndDelete(
            farmId
        );

        return res.status(200).json({
            success: true,
            message:
                "Farm deleted successfully",
            data: {
                farmId
            }
        });
    } catch (error) {
        console.error(
            "Delete farm error:",
            error
        );

        return res.status(500).json({
            success: false,
            message:
                "Unable to delete farm"
        });
    }
};

module.exports = {
    createFarm,
    getFarmById,
    getFarmsByFarmer,
    updateFarm,
    deleteFarm
};