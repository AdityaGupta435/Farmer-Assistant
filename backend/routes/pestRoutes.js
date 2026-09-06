const express = require("express");

const {
  getAllPests,
  getPestById,
} = require("../controllers/pestController");

const router = express.Router();

/*
========================================
GET ALL PESTS
GET /api/pests
GET /api/pests?crop=Tomato
========================================
*/

router.get("/", getAllPests);

/*
========================================
GET SINGLE PEST
GET /api/pests/:id
========================================
*/

router.get("/:id", getPestById);

module.exports = router;