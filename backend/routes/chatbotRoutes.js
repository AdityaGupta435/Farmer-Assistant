const express = require("express");
const router = express.Router();
const { sendMessage } = require("../controllers/chatbotController");
const { protect } = require("../middleware/authMiddleware");

// Optional auth — works for logged-in farmers with full context, or guests
const optionalAuth = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith("Bearer ")) {
    return protect(req, res, next);
  }
  next();
};

router.post("/message", optionalAuth, sendMessage);

module.exports = router;
