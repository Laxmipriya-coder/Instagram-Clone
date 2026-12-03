const express=require("express")
const authentication = require("../middlewares/authentication")
const { createpost } = require("../controllers/post.controller")

const usersRoute =express.Router()

usersRoute.post("/createpost",createpost)



module.exports=usersRoute