const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    username:String,
    age:Number,
    email:String,
    password:String,
    gender:String
});

module.exports = {userSchema}