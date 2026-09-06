const express = require("express");

const {
    getAllCrops,
    getCropById
} = require("../controllers/cropController");

const {
    recommendCrops
} = require("../controllers/cropRecommendationController");

const router = express.Router();


// Get all crops
router.get(
    "/",
    getAllCrops
);


// Get crop recommendations
router.post(
    "/recommend",
    recommendCrops
);


// Get crop by ID
router.get(
    "/:id",
    getCropById
);


module.exports = router;