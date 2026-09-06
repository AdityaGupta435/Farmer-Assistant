const express = require("express");

const {
  getFertilizers,
  getFertilizerById,
} = require("../controllers/fertilizerController");

const router = express.Router();


// Get all fertilizers
router.get("/", getFertilizers);


// Get fertilizer by ID
router.get("/:id", getFertilizerById);


module.exports = router;