
const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
    id: {type: String},
    title: {type: String},
    location: {type: String},
    image: {type: String},
    caption: {type: String},
    userID: {type: String},
    username: {type: String},
    user_profile: {type: String}
}, { timestamps: true });

module.exports = { postSchema };
