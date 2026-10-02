const express = require("express");

const {
  getAllPests,
  getPestCrops,
  getPestById,
  diagnosePestAI,
} = require("../controllers/pestController");

const router = express.Router();

/*
========================================
GET ALL PESTS
GET /api/pests
GET /api/pests?crop=Tomato&severity=high&search=borer
========================================
*/
router.get("/", getAllPests);

/*
========================================
GET DISTINCT CROPS WITH PEST SUMMARY
GET /api/pests/crops
========================================
*/
router.get("/crops", getPestCrops);

/*
========================================
AI PEST DIAGNOSIS
POST /api/pests/diagnose-ai
========================================
*/
router.post("/diagnose-ai", diagnosePestAI);

/*
========================================
GET SINGLE PEST BY ID
GET /api/pests/:id
========================================
*/
router.get("/:id", getPestById);

module.exports = router;