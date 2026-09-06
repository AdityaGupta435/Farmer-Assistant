const express = require("express");

const {
  recommendFertilizers,
} = require("../controllers/fertilizerRecommendationController");

const router = express.Router();


// Get fertilizer recommendations
router.post("/recommend", recommendFertilizers);


module.exports = router;