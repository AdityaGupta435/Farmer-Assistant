const User = require("../models/User");
const jwt = require("jsonwebtoken");


const registerUser = async (req, res) => {

    try {

        const {
            name,
            phone,
            password,
            language
        } = req.body;


        // Required fields
        if (!name || !phone || !password) {

            return res.status(400).json({
                success: false,
                message:
                    "Name, phone and password are required"
            });

        }


        // Password length
        if (password.length < 6) {

            return res.status(400).json({
                success: false,
                message:
                    "Password must be at least 6 characters"
            });

        }


        // Check existing user
        const existingUser =
            await User.findOne({ phone });


        if (existingUser) {

            return res.status(409).json({
                success: false,
                message:
                    "Phone number already registered"
            });

        }


        // Create user
        const user = await User.create({

            name: name.trim(),

            phone: phone.trim(),

            password,

            language:
                language === "en"
                    ? "en"
                    : "hi",

            role: "farmer"

        });


        // Never send password back
        return res.status(201).json({

            success: true,

            message:
                "Farmer registered successfully",

            data: {
                id: user._id,
                name: user.name,
                phone: user.phone,
                language: user.language,
                role: user.role
            }

        });

    } catch (error) {

        console.error(
            "Registration error:",
            error
        );


        return res.status(500).json({

            success: false,

            message:
                "Registration failed"

        });

    }
};

//Login User 
const loginUser = async (req, res) => {

    try {

        const {
            phone,
            password
        } = req.body;


        if (!phone || !password) {

            return res.status(400).json({
                success: false,
                message:
                    "Phone and password are required"
            });

        }


        const user = await User
            .findOne({ phone: phone.trim() })
            .select("+password");


        if (!user) {

            return res.status(401).json({
                success: false,
                message:
                    "Invalid phone number or password"
            });

        }


        const isPasswordCorrect =
            await user.comparePassword(password);

        if (!isPasswordCorrect) {
            return res.status(401).json({
                success: false,
                message: "Invalid phone number or password"
            });
        }


        const token = jwt.sign(
          {
            userId: user._id.toString(),
            role: user.role,
          },
          process.env.JWT_SECRET,
          {
            expiresIn: process.env.JWT_EXPIRES_IN || "7d",
          },
        );


       return res.status(200).json({
         success: true,

         message: "Login successful",

         data: {
           token,

           user: {
             id: user._id,
             name: user.name,
             phone: user.phone,
             language: user.language,
             role: user.role,
           },
         },
       });

    } catch (error) {

        console.error(
            "Login error:",
            error
        );


        return res.status(500).json({

            success: false,

            message:
                "Login failed"

        });

    }
};


// Change Password
const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        message: "Current password and new password are required",
      });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({
        success: false,
        message: "New password must be at least 6 characters",
      });
    }

    const userId = req.user?.userId || req.user?._id;
    const user = await User.findById(userId).select("+password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const isMatch = await user.comparePassword(currentPassword);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Current password is incorrect",
      });
    }

    user.password = newPassword;
    await user.save();

    return res.status(200).json({
      success: true,
      message: "Password updated successfully",
    });
  } catch (error) {
    console.error("Change password error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to change password",
    });
  }
};


module.exports = {
    registerUser,
    loginUser,
    changePassword
};