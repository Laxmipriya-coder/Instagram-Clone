const express = require("express");
const { connectDatabase } = require("./config/db/db");
const { USER_MODEL } = require("./models/user.model");
const bcrypt = require("bcrypt");
const  crypto = require("crypto")

const app = express();
app.use(express.json());

// Database Connection
connectDatabase();

// Get All Users
app.get("/allusers", async (req, res) => {
    const allUsers = await USER_MODEL.find()
    console.log(allUsers);
    res.status(200).json({ allUsers })
})

// Create a new User
app.post("/createuser", async (req, res) => {
    try {
        const { username, email, password, age } = req.body

        if (!username || !email || !password || !age) {
            return res.status(400).json({ message: "All fields Required.........." })
        }
        const existUser = await USER_MODEL.findOne({ email });
        if (existUser) {
            return res.status(400).json({ messsage: "Email is already exists" });
        }
        const hashedPassword = await bcrypt.hash(password, 8)
        const value = await USER_MODEL.insertOne({ username, email, password: hashedPassword, age });
        res.status(201).json({ message: "User Created Successfully", value })
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error" })
    }
})

// UpdateUser
app.put("/updateuser/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const newData = req.body;
        for (let key in newData) {
            if (newData[key] === "") {
                return res.status(400).json({ message: "All fields are required" })
            }
        }
        const currentUser = await USER_MODEL.findById(id);
        if (!currentUser) {
            return res.status(404).json({ message: "User Not Found" })
        }
        if (newData.password) {
            newData.password = await bcrypt.hash(newData.password, 8);
        }
        const value = await USER_MODEL.findByIdAndUpdate(id, newData)
        res.status(200).json({ message: "User Updated Successfully", value })
    } catch (error) {
        return res.status(500).json({ message: "Internal Server Error" })
    }
})

// DeleteUser
app.delete("/deleteuser/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const deleteUser = await USER_MODEL.findByIdAndDelete(id);
        if (!deleteUser) {
            return res.status(404).json({ message: "User Not Found" })
        }
        return res.status(200).json({ message: "User deleted Successfully", })
    } catch (error) {
        return res.status(500).json({ message: "Internal server error" });
    }
})


// OTP Generation
const generateOTP = () => {
    return crypto.randomInt(100000, 1000000).toString();
};
console.log(generateOTP());

app.listen(8090, () => {
    console.log("Server is running");
})
