const express = require("express");

const {
  protect,
} = require("../middleware/authMiddleware");

const {
  createFarmer,
  getFarmerById,
  updateFarmer,
  getFarmerDashboard,
} = require("../controllers/farmerController");

const router = express.Router();

/*
 * Public registration
 */

router.post(
  "/",
  createFarmer
);

/*
 * Protected farmer APIs
 */

router.get(
  "/:id/dashboard",
  protect,
  getFarmerDashboard
);

router.get(
  "/:id",
  protect,
  getFarmerById
);

router.put(
  "/:id",
  protect,
  updateFarmer
);

module.exports = router;