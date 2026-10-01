const express = require("express");

const {
  createFarmingTransaction,
  getFarmingTransactions,
  getFarmingTransactionSummary,
  getExpenseCategoryBreakdown,
  updateFarmingTransaction,
  deleteFarmingTransaction,
  getFarmCropFinancialAnalysis,
} = require("../controllers/farmingTransactionController");

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// All farming transaction routes require authentication
router.use(protect);

// Create expense / income transaction
router.post("/", createFarmingTransaction);

// Get farming transaction summary
router.get(
  "/summary",
  getFarmingTransactionSummary
);

// Get expense category breakdown
router.get(
  "/category-breakdown",
  getExpenseCategoryBreakdown
);

// Get farm / crop wise financial analysis
router.get(
  "/financial-analysis",
  getFarmCropFinancialAnalysis
);

// Update farming transaction
router.patch(
  "/:id",
  updateFarmingTransaction
);

// Delete farming transaction
router.delete(
  "/:id",
  deleteFarmingTransaction
);

// Get farming transaction history
router.get("/", getFarmingTransactions);

module.exports = router;