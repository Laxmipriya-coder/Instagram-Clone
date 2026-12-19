const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
    title:String,
    location:String, 
    image:String, 
    caption:String 
}, { timestamps: true })

module.exports = {postSchema}
