require("dotenv").config()
const express = require("express");
const { connectDB } = require("./config/db/db");
const {USER_MODEL} = require("./models/user.model");
const bcrypt = require("bcrypt");
const JWT = require("jsonwebtoken");
const authentication = require("./middleware/authentication");
const authorization = require("./middleware/authorization");
const cookieParser = require('cookie-parser');
const sendEmail = require("./utils/sendEmail");


const app = express();
app.use(cookieParser());
app.use(express.json())

//connect the db
connectDB();

app.get("/users", authentication, authorization("admin"), async (req, res) => {
    try {
        const allusers = await USER_MODEL.find({}, { password: 0 })
        console.log(allusers);
        res.status(200).json({ allusers })
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: 'error', error: error.message })
    }

})

app.post("/createuser", async (req, res) => {
    try {
        const user = await USER_MODEL.create(req.body)
        await user.save()
        const html = `<body>
<div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 30px; text-align: center; background: #f5f7ff; border-radius: 15px;">

    <h1 style="color: #2563eb;">
        Welcome to Time Pass, ${req.body.username}! 🎉
    </h1>

    <p style="font-size: 16px; color: #444; line-height: 1.7;">
        Hello ${req.body.username},
    </p>

    <p style="font-size: 15px; color: #555; line-height: 1.7;">
        We're excited to have you here! Get ready to explore,
        connect, and make every moment more enjoyable.
        Your journey with Time Pass starts now!
    </p>

    <h3 style="color: #2563eb;">
        Let's make your time worthwhile! 💙
    </h3>

    <p style="color: #888; font-size: 13px;">
        Best Regards,<br>
        Team Time Pass
    </p>

</div>
</body>
`
        const info = await sendEmail(req.body.email, "Welcome to Time Pass App!......", html)
        console.log(info);
        res.status(201).json({ message: "user created", user })
    } catch (error) {
        res.status(500).json({ message: "Internal server Error,error:error.message" })
        console.log(error);
    }
})

app.put("/updateuser", authentication, async (req, res) => {
    try {
        const id = req.userID
        const newData = req.body
        for (let key in newData) {
            if (newData[key] === "") return res.status(400).json({ message: "All fields are required" })
        }
        const currentUser = await USER_MODEL.findById(id)
        if (!currentUser) return res.status(404).json({ message: "user not found" })
        const result = await USER_MODEL.findByIdAndUpdate(id, newData, { new: true })
        res.status(200).json({ message: "user updated successfully", result })
    } catch (error) {
        res.status(500).json({
            message: "Internal server error"
        });

    }
});

app.post("/login", async (req, res) => {
    try {
        const { email } = req.body;
        // Step 1: Check email
        if (!email) {
            return res.status(400).json({
                message: "Email is required"
            });
        }
        // Step 2: Find user
        const existUser = await USER_MODEL.findOne({ email });

        if (!existUser) {
            return res.status(404).json({
                message: "Email is not registered"
            });
        }

        // Step 3: Generate JWT token
        const token = JWT.sign(
            {
                userid: existUser._id,
                role: existUser.role
            },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );

        res.cookie("token", token, {
            httpOnly: true,
            sameSite: "strict",
            maxAge: 60 * 60 * 1000
        })

        // Step 4: Send response
        res.status(200).json({
            message: "Login successful",
            status: true
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Internal server error"
        });
    }
});




app.delete("/deleteuser/:id", async (req, res) => {
    try {
        const { id } = req.params;
        // Step 1: Check whether user exists
        const currentUser = await USER_MODEL.findById(id);
        if (!currentUser) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        const result = await USER_MODEL.findByIdAndDelete(id);

        res.status(200).json({
            message: "User deleted successfully",
            result
        });
    } catch (error) {
        res.status(500).json({
            message: "internal server error"
        });
    }
});

app.patch("/forgot-password", async (req, res) => {
    try {
        const { email, password } = req.body

        if (!email) return res.status(404).json({ message: "Email is required" })

        const user = await USER_MODEL.findOne({ email })

        if (!user) return res.status(404).json({ message: "email is not register" })

        if (!password) res.status(400).json({ message: "Password is required" })

        const newpassword = password

        const result = await USER_MODEL.findByIdAndUpdate(
            user._id,
            { password: newpassword },
            { new: true }
        )

        res.status(200).json({ message: "Password updated", result })
    } catch (error) {
        res.status(500).json({ message: "internal server error" })
    }
})

// OTP Generatores
const crypto = require("crypto");

app.get("/getotp", authentication, async (req, res) => {
    try {
        // Get logged-in user's ID
        const userId = req.userID;

        // Find user
        const user = await USER_MODEL.findById(userId);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        // Generate 6-digit OTP
        const otp = crypto.randomInt(100000, 1000000).toString();

        // Hash OTP before storing
        const hashedOTP = await bcrypt.hash(otp, 10);

        user.otpHash = hashedOTP;
        user.otpExpiresAt = Date.now() + 5 * 60 * 1000;

        await user.save();

        // Send OTP through email
        const html = `
            <h2>Your OTP Verification Code</h2>
            <h1>${otp}</h1>
            <p>This OTP is valid for 5 minutes.</p>
        `;

        await sendEmail(
            user.email,
            "Your OTP Verification Code",
            html
        );

        res.status(200).json({
            message: "OTP sent successfully to your registered email"
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Internal server error"
        });
    }
});

const port = process.env.PORT || 8000;
app.listen(port, () => {
    console.log(`Server running on port:${port}`);
});