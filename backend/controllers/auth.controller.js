const fs = require("fs");
const crypto = require("crypto");
const { findAllData, insertData, findByEmail } = require("../utils/utils");
const userpath = "./db/users.json";

const register_controller = (req, res) => {
  try {
    const { username, age, email, password, gender } = req.body;

    if (!username || !age || !email || !password || !gender) {
      return res.status(400).json({ message: "insufficent data" });
    }

    const allusers = findAllData(userpath);
    const isEmailExist = allusers.find((user) => user.email === email);
    if (isEmailExist) {
      return res.status(409).json({ message: "Email is already register." });
    }

    const newUser = {
      id: crypto.randomUUID(),
      username,
      age,
      email,
      password,
      gender,
    };

    const result = insertData(userpath, newUser);
    if (!result) {
      return res.status(500).json({ message: "Failed to register" });
    }

    res.status(201).json({ message: "Register successfully" });
  } catch (error) {
    res.status(500).json({ message: "internal server error", error });
  }
};


const login_controller=(req, res)=>{
  try {
    const {email,password}=req.body
    if(!email || !password){
      return res.status(400).json({message:"email and password are required"})
    }
    const currentUser=findByEmail(email);

    if(!currentUser) return res.status(404).json({message:"Email is not register"})
    if(currentUser.password!==password) return res.status(400).json({message:"password is incorrect"})
    
      res.status(200).json({message:"Login successfully"})
    
  } catch (error) {
    res.status(500).json({message:"Internal server error"})
  }
}

module.exports = { register_controller ,login_controller};
