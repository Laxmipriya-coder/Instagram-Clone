const crypto = require("crypto");
const { USER_MODEL } = require("../model/user.model");
const { POST_MODEL } = require("../model/post.model");

const createpost = async (req, res) => {
  try {
    const { title, location, image, caption } = req.body;
    if (!title || !location || !image || !caption) return res.status(422).json({ message: "insufficient data" });
    const currentUser = await USER_MODEL.findOne({ id: req.userID });
    if (!currentUser) return res.status(400).json({ message: "Please Login again to create Post" });

    const newPost = await POST_MODEL.create({
      id: crypto.randomUUID(), title, location, image, caption,
      userID: currentUser.id, username: currentUser.username, user_profile: currentUser.profile_url
    });
    return res.status(201).json({ message: "post created Successfully", newPost });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server Error" });
  }
};

const fetchAllPost = async (req, res) => {
  try {
    const userPost = await POST_MODEL.find({ userID: req.userID }).sort({ createdAt: -1 });
    return res.status(200).json({ message: "All Post", userPost });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server Error" });
  }
};

const updatePost = async (req, res) => {
  try {
    const { id } = req.params;
    const currentPost = await POST_MODEL.findOne({ id });
    if (!currentPost) return res.status(404).json({ message: "Unable to find post" });
    if (currentPost.userID !== req.userID) return res.status(401).json({ message: "You are not allowed to edit" });

    const { title, location, image, caption } = req.body;
    if (title !== undefined) currentPost.title = title;
    if (location !== undefined) currentPost.location = location;
    if (image !== undefined) currentPost.image = image;
    if (caption !== undefined) currentPost.caption = caption;
    await currentPost.save();
    return res.status(200).json({ message: "post updated Successfully", updatePost: currentPost });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server Error" });
  }
};

const deletePost = async (req, res) => {
  try {
    const currentPost = await POST_MODEL.findOne({ id: req.params.id });
    if (!currentPost) return res.status(404).json({ message: "Unable to find the post" });
    if (currentPost.userID !== req.userID) return res.status(401).json({ message: "you are not allowed to delete." });
    await currentPost.deleteOne();
    return res.status(200).json({ message: "Post Deleted successfully" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server Error" });
  }
};

const getOnePost = async (req, res) => {
  try {
    const currentUser = await USER_MODEL.findOne({ id: req.userID });
    if (!currentUser) return res.status(400).json({ message: "Invalid user" });
    const currentPost = await POST_MODEL.findOne({ id: req.params.id });
    if (!currentPost) return res.status(404).json({ message: "Post not Found" });
    if (currentUser.id !== currentPost.userID) return res.status(401).json({ message: "you are not allowed to get this post" });
    return res.status(200).json({ message: "post sent successfully", post: currentPost });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server Error" });
  }
};

module.exports = { createpost, fetchAllPost, updatePost, deletePost, getOnePost };
