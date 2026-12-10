const mongoose = require("mongoose");

const connectDB = async ()=>{
    try {
        await mongoose.connect("mongodb://localhost:27017/expressdb")
        console.log("✅ Database Connected Successfully");
    } catch (error) {
        console.log("❌ Failed to connect Database");
    }
}

module.exports = {connectDB}