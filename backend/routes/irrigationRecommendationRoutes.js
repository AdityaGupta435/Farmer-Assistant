const express = require("express");

const {
  recommendIrrigation,
} = require("../controllers/irrigationRecommendationController");

const router = express.Router();

// Get irrigation recommendations
router.post("/recommend", recommendIrrigation);

module.exports = router;