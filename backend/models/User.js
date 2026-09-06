const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");


const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        phone: {
            type: String,
            required: true,
            unique: true,
            trim: true
        },

        password: {
            type: String,
            required: true,
            minlength: 6,
            select: false
        },

        language: {
            type: String,
            enum: ["hi", "en"],
            default: "hi"
        },

        role: {
            type: String,
            enum: ["farmer", "admin"],
            default: "farmer"
        }
    },

    {
        timestamps: true
    }
);


// Password hash hone se pehle
userSchema.pre(
    "save",
    async function () {

        if (!this.isModified("password")) {
            return;
        }


        const salt =
            await bcrypt.genSalt(10);


        this.password =
            await bcrypt.hash(
                this.password,
                salt
            );

    }
);

// Login ke time password verify karne ke liye
userSchema.methods.comparePassword =
    async function (candidatePassword) {

        return bcrypt.compare(
            candidatePassword,
            this.password
        );
    };


module.exports = mongoose.model(
    "User",
    userSchema
);