const express = require("express");

const {
    registerUser,
    loginUser,
    changePassword,
} = require("../controllers/authController");

const {
    protect
} = require("../middleware/authMiddleware");


const router = express.Router();


router.post(
    "/register",
    registerUser
);

router.post(
    "/login",
    loginUser
);


router.get(
    "/me",
    protect,
    (req, res) => {

        res.status(200).json({

            success: true,

            message:
                "Authentication successful",

            user: req.user

        });

    }
);

router.put("/change-password", protect, changePassword);

module.exports = router;