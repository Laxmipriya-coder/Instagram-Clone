const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    id: { type: String},
    username: { type: String},
    age: { type: Number},
    email: { type: String},
    password: { type: String},
    gender: { type: String},
    profile_url: { type: String, default: "https://i.pinimg.com/736x/16/08/31/1608316ba56b6899c13b19f18bcd85ce.jpg" }
}, { timestamps: true })

module.exports = {userSchema}
