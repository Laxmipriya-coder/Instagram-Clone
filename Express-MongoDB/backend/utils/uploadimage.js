const cloudinary = require("../config/cloudinary/cloudinary")

// mimtype - it defines what type of file

const uploadImage = async (file)=>{
    const result = await cloudinary.uploader.upload(
        `data: ${file.mimetype}, base64, ${file.buffer.toString('base64')}`,
        {
            folder: "profile_pictures"
        }
    )
    return{
        url:result.secure_url,
        public_id:result.public_id
    }
}

module.exports = uploadImage