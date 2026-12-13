const { processChatMessage } = require("../services/farmerChatbotService");

/**
 * Handle incoming chat messages
 * POST /api/chatbot/message
 */
const sendMessage = async (req, res) => {
  try {
    const { message, language } = req.body;
    const userId = req.user ? (req.user.userId || req.user._id) : null;

    if (!message || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: "Message is required",
      });
    }

    const result = await processChatMessage({
      message: message.trim(),
      userId,
      language: language || (req.user ? req.user.language : "hi"),
    });

    return res.status(200).json({
      success: true,
      data: {
        reply: result.reply,
        source: result.source,
        timestamp: new Date().toISOString(),
      },
    });
  } catch (error) {
    console.error("Chatbot controller error:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to generate AI response",
    });
  }
};

module.exports = {
  sendMessage,
};
