const { findByID, insertData, findAllData } = require("../utils/utils");
const crypto=require("crypto")
const createpost=async (req,res) => {
    try {
        const userID=req.userID;
    const {title,location,image,caption}=req.body
    if(!title || !location || !image || !caption) return res.status(422).json({message:"insufficient data"})

    const currentUser=findByID(userID)
    if(!currentUser)return res.status(400).json({message:"Please Login again to create Post"})
    
    const newPost={
        id:crypto.randomUUID(),
        title,
        location,
        image,
        caption,
        userID,
        username:currentUser.username,
        user_profile:currentUser.profile_url
    }
    let result=insertData("./db/post.json",newPost)
    if(!result) return res.status(400).json({message:"Failed to create post"})
    
    res.status(201).json({message:"post created Successfully",newPost})
    } catch (error) {
        res.status(500).json({message:"Internal server Error"})
    }
    
}

const fetchAllPost=async (req,res) => {
    try {
        const userID=req.userID
    const allposts=findAllData("./db/post.json")
    const userPost=allposts.filter((post)=>post.userID===userID)
    res.status(200).json({message:"All Post",userPost})
    } catch (error) {
        res.status(500).json({message:"Internal server Error"})
    }
}

module.exports={createpost,fetchAllPost}