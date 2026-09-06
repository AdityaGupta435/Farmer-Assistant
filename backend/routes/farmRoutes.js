const express = require("express");

const {
    protect
} = require("../middleware/authMiddleware");

const {
    createFarm,
    getFarmById,
    getFarmsByFarmer,
    updateFarm,
    deleteFarm
} = require("../controllers/farmController");

const router = express.Router();

/*
 * All farm APIs require authentication.
 */

router.use(protect);

/*
 * Create farm
 */

router.post(
    "/",
    createFarm
);

/*
 * Get all farms belonging to a farmer
 */

router.get(
    "/farmer/:farmerId",
    getFarmsByFarmer
);

/*
 * Update farm
 */

router.put(
    "/:id",
    updateFarm
);

/*
 * Delete farm
 */

router.delete(
    "/:id",
    deleteFarm
);

/*
 * Get single farm
 *
 * Keep this after /farmer/:farmerId
 * so the specific route remains clear.
 */

router.get(
    "/:id",
    getFarmById
);

module.exports = router;