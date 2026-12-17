const mongoose = require("mongoose");
const otpSchema = require("../schema/otp.schema");

const OTP_MODEL = mongoose.model("otp",otpSchema)

module.exports = OTP_MODEL