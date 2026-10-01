const dns = require("dns");
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
require("dotenv").config();


const connectDB = require("./config/database");
dns.setServers(["8.8.8.8", "1.1.1.1"])


const app = express();

const PORT = process.env.PORT || 5000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));

const farmerRoutes = require("./routes/farmerRoutes");
const farmRoutes = require("./routes/farmRoutes");
const authRoutes =require("./routes/authRoutes");
const cropRoutes = require("./routes/cropRoutes");
const weatherRoutes = require("./routes/weatherRoutes");
const farmCropRoutes = require("./routes/farmCropRoutes");

const fertilizerRoutes = require("./routes/fertilizerRoutes");
const fertilizerRecommendationRoutes = require("./routes/fertilizerRecommendationRoutes");

const irrigationRecommendationRoutes = require("./routes/irrigationRecommendationRoutes");
const diseaseRoutes = require("./routes/diseaseRoutes");
const pestRoutes = require("./routes/pestRoutes");

const governmentSchemeRoutes = require("./routes/governmentSchemeRoutes");
const farmingTransactionRoutes = require("./routes/farmingTransactionRoutes");
const chatbotRoutes = require("./routes/chatbotRoutes");


const User = require("./models/User");
const Farm = require("./models/Farm");
app.use("/api/farmers", farmerRoutes);
app.use("/api/farms", farmRoutes);
app.use("/api/auth",authRoutes);
app.use("/api/crops", cropRoutes);
app.use("/api/weather",weatherRoutes);
app.use("/api/farm-crops", farmCropRoutes);

app.use("/api/fertilizers", fertilizerRoutes);
app.use("/api/fertilizers",fertilizerRecommendationRoutes);
app.use("/api/irrigation",irrigationRecommendationRoutes);

app.use("/api/diseases",diseaseRoutes);
app.use("/api/pests", pestRoutes);
app.use("/api/government-schemes",governmentSchemeRoutes);

app.use("/api/farming-transactions",farmingTransactionRoutes);
app.use("/api/chatbot", chatbotRoutes);




// Test route
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Offline Farmer Assistant API is running"
    });
});

connectDB();

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});