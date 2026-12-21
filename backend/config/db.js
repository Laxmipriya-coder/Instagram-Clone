
const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URL);
        console.log("✅ Database Connected Successfully");
    } catch (error) {
        console.error("❌ Failed to connect with database:", error.message);
        process.exit(1);
    }
};

module.exports = { connectDB };
