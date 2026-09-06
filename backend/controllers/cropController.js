const Crop = require("../models/Crop");


// Get all active crops
const getAllCrops = async (req, res) => {
    try {

        const crops = await Crop.find({
            isActive: true
        }).sort({
            name: 1
        });

        return res.status(200).json({
            success: true,
            count: crops.length,
            data: crops
        });

    } catch (error) {

        console.error(
            "Get crops error:",
            error
        );

        return res.status(500).json({
            success: false,
            message: "Unable to get crops"
        });
    }
};


// Get crop by ID
const getCropById = async (req, res) => {
    try {

        const crop = await Crop.findOne({
            _id: req.params.id,
            isActive: true
        });

        if (!crop) {
            return res.status(404).json({
                success: false,
                message: "Crop not found"
            });
        }

        return res.status(200).json({
            success: true,
            data: crop
        });

    } catch (error) {

        console.error(
            "Get crop error:",
            error
        );

        return res.status(500).json({
            success: false,
            message: "Unable to get crop"
        });
    }
};


module.exports = {
    getAllCrops,
    getCropById
};