const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    username :String,
    email:String,
    passwor:String,
    age:Number
})

module.exports = {userSchema}