
const crypto = require("crypto");
const { USER_MODEL } = require("../model/user.model");
const { POST_MODEL } = require("../model/post.model");

// CREATE POST
const createpost = async (req, res) => {
  try {
    const { title, location, image, caption } = req.body;

    if (!title || !location || !image || !caption) {
      return res.status(422).json({
        message: "Insufficient data"
      });
    }

    // Find logged-in user using MongoDB _id
    const currentUser = await USER_MODEL.findById(req.userID);

    if (!currentUser) {
      return res.status(400).json({
        message: "Please Login again to create Post"
      });
    }

    // Save post in MongoDB
    const newPost = await POST_MODEL.create({
      id: crypto.randomUUID(),
      title,
      location,
      image,
      caption,
      userID: currentUser._id.toString(),
      username: currentUser.username,
      user_profile: currentUser.profile_url
    });

    return res.status(201).json({
      message: "Post created successfully",
      newPost
    });

  } catch (error) {
    console.error("Create Post Error:", error);

    return res.status(500).json({
      message: "Internal server error"
    });
  }
};


// FETCH ALL POSTS OF LOGGED-IN USER
const fetchAllPost = async (req, res) => {
  try {
    const userPost = await POST_MODEL.find({
      userID: req.userID
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      message: "All Posts",
      userPost
    });

  } catch (error) {
    console.error("Fetch Posts Error:", error);

    return res.status(500).json({
      message: "Internal server error"
    });
  }
};


// UPDATE POST
const updatePost = async (req, res) => {
  try {
    const { id } = req.params;

    const currentPost = await POST_MODEL.findOne({ id });

    if (!currentPost) {
      return res.status(404).json({
        message: "Unable to find post"
      });
    }

    if (currentPost.userID !== req.userID) {
      return res.status(403).json({
        message: "You are not allowed to edit this post"
      });
    }

    const { title, location, image, caption } = req.body;

    if (title !== undefined) currentPost.title = title;
    if (location !== undefined) currentPost.location = location;
    if (image !== undefined) currentPost.image = image;
    if (caption !== undefined) currentPost.caption = caption;

    await currentPost.save();

    return res.status(200).json({
      message: "Post updated successfully",
      updatePost: currentPost
    });

  } catch (error) {
    console.error("Update Post Error:", error);

    return res.status(500).json({
      message: "Internal server error"
    });
  }
};


// DELETE POST
const deletePost = async (req, res) => {
  try {
    const currentPost = await POST_MODEL.findOne({
      id: req.params.id
    });

    if (!currentPost) {
      return res.status(404).json({
        message: "Unable to find the post"
      });
    }

    if (currentPost.userID !== req.userID) {
      return res.status(403).json({
        message: "You are not allowed to delete this post"
      });
    }

    await currentPost.deleteOne();

    return res.status(200).json({
      message: "Post deleted successfully"
    });

  } catch (error) {
    console.error("Delete Post Error:", error);

    return res.status(500).json({
      message: "Internal server error"
    });
  }
};


// GET SINGLE POST
const getOnePost = async (req, res) => {
  try {
    const currentUser = await USER_MODEL.findById(req.userID);

    if (!currentUser) {
      return res.status(400).json({
        message: "Invalid user"
      });
    }

    const currentPost = await POST_MODEL.findOne({
      id: req.params.id
    });

    if (!currentPost) {
      return res.status(404).json({
        message: "Post not found"
      });
    }

    if (currentPost.userID !== currentUser._id.toString()) {
      return res.status(403).json({
        message: "You are not allowed to view this post"
      });
    }

    return res.status(200).json({
      message: "Post sent successfully",
      post: currentPost
    });

  } catch (error) {
    console.error("Get One Post Error:", error);

    return res.status(500).json({
      message: "Internal server error"
    });
  }
};


module.exports = {
  createpost,
  fetchAllPost,
  updatePost,
  deletePost,
  getOnePost
};
 