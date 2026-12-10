const express = require("express");
const { connectDB } = require("./config/db/db");
const { USER_MODEL } = require("./models/user.model");
const app = express();

app.use(express.json())
// Connect DB
connectDB();

// Fetch data
app.get("/users", async (req, res) => {
    const allUsers = await USER_MODEL.find()
    console.log(allUsers);
    res.status(200).json({ allUsers })
})


// Create user
app.post("/createuser", async (req, res) => {
    try {
        const { username, email, password, gender, age } = req.body;
        if (!username || !email || !password || !gender || !age) {
            return res.status(400).json({ message: "All fields are required" })
        }
        const existUser = await USER_MODEL.findOne({ email })
        if (existUser) {
            return res.status(400).json({ message: "Email is already Present" })
        }
        const result = await USER_MODEL.insertOne({ username, email, password, gender, age })
        res.status(201).json({ message: "User created Successfully", result })
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal Server Error" })
    }
})

// Update
app.put("/updateuser/:id", async (req, res) => {
    try {
        const { id } = req.params
        const newData = req.body;
        for (let key in newData) {
            if (newData[key] === "") {
                return res.status(400).json({ message: "All fields are required" })
            }
        }
        const currentUser = await USER_MODEL.findById(id);

        if (!currentUser) {
            return res.status(404).json({ message: "User not found" })
        }

        const result = await USER_MODEL.findByIdAndUpdate(id, newData)
        res.status(200).json({ message: "User Updated Successfully", result })
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error" })
    }
})

// Delete User

app.delete("/deleteuser/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const deletedUser = await USER_MODEL.findByIdAndDelete(id);

        if (!deletedUser) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            message: "User deleted successfully",
            deletedUser
        });

    } catch (error) {
        res.status(500).json({
            message: "Error deleting user",
            error: error.message
        });
    }
});


app.listen(8090, () => {
    console.log("Server is running");
})