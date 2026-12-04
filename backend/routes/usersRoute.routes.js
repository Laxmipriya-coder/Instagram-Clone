const express=require("express")
const authentication = require("../middlewares/authentication")
const { createpost, fetchAllPost } = require("../controllers/post.controller")

const usersRoute =express.Router()

usersRoute.post("/createpost",createpost)
usersRoute.get("/allpost",fetchAllPost)



module.exports=usersRoute