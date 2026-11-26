const express=require("express")
const { register_controller, login_controller } = require("../controllers/auth.controller")

const publicRoute=express.Router()


publicRoute.post("/register",register_controller)

publicRoute.post("/login",login_controller)

module.exports=publicRoute