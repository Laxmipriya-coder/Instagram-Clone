const { findByID } = require("../utils/utils");
const crypto=require("crypto")
const createpost=async (req,res) => {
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
        user_profile:currentUser.profile_url
    }
    
    
}


module.exports={createpost}