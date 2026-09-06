const express = require("express");

const {
    createFarmCrop,
    getFarmCrops,
    updateFarmCrop
} = require("../controllers/farmCropController");

const router = express.Router();


// Add crop to a farm
router.post("/", createFarmCrop);
router.get("/farm/:farmId", getFarmCrops);
router.patch("/:id", updateFarmCrop);


module.exports = router;