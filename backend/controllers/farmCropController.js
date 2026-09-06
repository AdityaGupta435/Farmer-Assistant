const Farm = require("../models/Farm");
const Crop = require("../models/Crop");
const FarmCrop = require("../models/FarmCrop");

const createFarmCrop = async (req, res) => {
    try {
        const {
            farmId,
            cropId,
            sowingDate,
            season,
            growthStage,
            area,
            notes
        } = req.body;

        // -----------------------------
        // Validation
        // -----------------------------

        if (!farmId || !cropId || !sowingDate) {
            return res.status(400).json({
                success: false,
                message: "Farm ID, crop ID and sowing date are required"
            });
        }

        // -----------------------------
        // Check Farm
        // -----------------------------

        const farm = await Farm.findById(farmId);

        if (!farm) {
            return res.status(404).json({
                success: false,
                message: "Farm not found"
            });
        }

        // -----------------------------
        // Check Crop
        // -----------------------------

        const crop = await Crop.findById(cropId);

        if (!crop || !crop.isActive) {
            return res.status(404).json({
                success: false,
                message: "Crop not found"
            });
        }

        // -----------------------------
        // Create Farm Crop
        // -----------------------------

        const farmCrop = await FarmCrop.create({
            farm: farmId,
            crop: cropId,
            sowingDate,
            season: season || "other",
            growthStage: growthStage || "seed",
            area: area || {},
            notes: notes || ""
        });

        // -----------------------------
        // Response
        // -----------------------------

        return res.status(201).json({
            success: true,
            message: "Crop added to farm successfully",
            data: farmCrop
        });

    } catch (error) {

        console.error(
            "Create farm crop error:",
            error
        );

        return res.status(500).json({
            success: false,
            message: "Unable to add crop to farm"
        });
    }
};

const getFarmCrops = async (req, res) => {
    try {
        const farmId = req.params.farmId;

        const farm = await Farm.findById(farmId);

        if (!farm) {
            return res.status(404).json({
                success: false,
                message: "Farm not found"
            });
        }

        const farmCrops = await FarmCrop.find({
            farm: farmId
        })
            .populate(
                "crop",
                "name localNames category description waterRequirement durationDays expectedYield"
            )
            .sort({
                createdAt: -1
            });

        return res.status(200).json({
            success: true,
            count: farmCrops.length,
            data: farmCrops
        });

    } catch (error) {

        console.error(
            "Get farm crops error:",
            error
        );

        return res.status(500).json({
            success: false,
            message: "Unable to get farm crops"
        });
    }
};

const updateFarmCrop = async (req, res) => {
    try {
        const { cropId } = req.body;

        if (!cropId) {
            return res.status(400).json({
                success: false,
                message: "Crop ID is required"
            });
        }

        const crop = await Crop.findById(cropId);

        if (!crop || !crop.isActive) {
            return res.status(404).json({
                success: false,
                message: "Crop not found"
            });
        }

        const farmCrop = await FarmCrop.findByIdAndUpdate(
            req.params.id,
            {
                crop: cropId
            },
            {
                new: true,
                runValidators: true
            }
        ).populate(
            "crop",
            "name localNames category description waterRequirement durationDays expectedYield"
        );

        if (!farmCrop) {
            return res.status(404).json({
                success: false,
                message: "Farm crop not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Farm crop updated successfully",
            data: farmCrop
        });

    } catch (error) {
        console.error("Update farm crop error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to update farm crop"
        });
    }
};

module.exports = {
    createFarmCrop,
    getFarmCrops,
    updateFarmCrop,
};