const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    username:String,
    age:Number,
    email:String,
    password:String,
    passwordResetOtpHash: String,
    passwordResetOtpExpiresAt: Date,
    gender:String,
    role: { type: String, enum: ["user", "admin"], default: "user" }
});

module.exports = {userSchema}
