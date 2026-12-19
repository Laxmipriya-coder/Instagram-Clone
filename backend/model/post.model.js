const mongoose = require("mongoose");
const { postSchema } = require("../schema/post.schema");

const POST_MODEL = mongoose.model("post",postSchema)

module.exports = {POST_MODEL}
