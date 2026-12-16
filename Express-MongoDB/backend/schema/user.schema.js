const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    username:String,
    age:Number,
    email:String,
    password:String,
    gender:String,
    role: { type: String, enum: ["user", "admin"], default: "user" },
    otpHash: {
        type: String,
        default: null
    },

    otpExpiresAt: {
        type: Date,
        default: null
    }
});

module.exports = {userSchema}
