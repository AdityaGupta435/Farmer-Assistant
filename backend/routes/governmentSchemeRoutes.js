const express = require("express");

const {
    getGovernmentSchemes,
    getGovernmentSchemeById,
    getEligibleSchemes
} = require("../controllers/governmentSchemeController");

const {
    getMyEligibleSchemes
} = require("../controllers/governmentSchemeEligibilityController");

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();


// =====================================================
// PUBLIC ROUTES
// =====================================================

router.get("/", getGovernmentSchemes);

router.get("/eligible", getEligibleSchemes);


// =====================================================
// PROTECTED FARMER ROUTE
// =====================================================

router.get(
    "/my-eligible",
    protect,
    getMyEligibleSchemes
);


// =====================================================
// SINGLE SCHEME
// =====================================================

router.get(
    "/:id",
    getGovernmentSchemeById
);


module.exports = router;