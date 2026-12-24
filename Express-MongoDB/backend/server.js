require("dotenv").config()
const express = require("express");
const { connectDB } = require("./config/db/db");
const { USER_MODEL } = require("./models/user.model");
const bcrypt = require("bcrypt");
const JWT = require("jsonwebtoken");
const authentication = require("./middleware/authentication");
const authorization = require("./middleware/authorization");
const cookieParser = require('cookie-parser');
const sendEmail = require("./utils/sendEmail");
const crypto = require("crypto");
const OTP_MODEL = require("./models/otp.model");
const uploadImage = require("./utils/uploadimage");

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

app.post("/forgot-password", async (req, res) => {
    try {
        const { email } = req.body

        if (!email) return res.status(400).json({ message: "Email is required" })

        const user = await USER_MODEL.findOne({ email })

        if (!user) return res.status(404).json({ message: "Email is not registered" })

        const otp = crypto.randomInt(100000, 1000000).toString()
        user.passwordResetOtpHash = crypto.createHash("sha256").update(otp).digest("hex")
        user.passwordResetOtpExpiresAt = new Date(Date.now() + 10 * 60 * 1000)
        await user.save()

        const html = `<p>Your password reset code is <strong>${otp}</strong>.</p><p>It expires in 10 minutes. If you did not request this, ignore this email.</p>`
        await sendEmail(email, "Your password reset code", html)

        res.status(200).json({ message: "OTP sent to your email" })
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Could not send OTP" })
    }
})

app.patch("/forgot-password", async (req, res) => {
    try {
        const { email, otp, password } = req.body
        if (!email || !otp || !password) {
            return res.status(400).json({ message: "Email, OTP, and new password are required" })
        }

        const user = await USER_MODEL.findOne({ email })
        if (!user) return res.status(404).json({ message: "Email is not registered" })

        const submittedOtpHash = crypto.createHash("sha256").update(String(otp)).digest("hex")
        if (!user.passwordResetOtpHash || !user.passwordResetOtpExpiresAt ||
            user.passwordResetOtpExpiresAt.getTime() < Date.now() ||
            submittedOtpHash !== user.passwordResetOtpHash) {
            return res.status(400).json({ message: "Invalid or expired OTP" })
        }

        user.password = await bcrypt.hash(password, 10)
        user.passwordResetOtpHash = undefined
        user.passwordResetOtpExpiresAt = undefined
        await user.save()

        res.status(200).json({ message: "Password updated" })
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Internal server error" })
    }
})

// OTP Generation
app.post("/send-otp", async (req, res) => {
    const { email } = req.body;
    if (!email) {
        return res.status(400).json({
            message: "Email is required"
        });
    }
    const existuser = await USER_MODEL.findOne({ email });
    if (!existuser) {
        return res.status(404).json({ message: "Email is not registered" })
    }

    const otp = crypto.randomInt(100000, 1000000).toString();

    const hashedEmail = email.split("@")[0].slice(0, 4).padEnd(15, "*").concat("@gmail.com")

    // Delete previous otp
    await OTP_MODEL.deleteMany({
        userId: existuser._id
    });
    // Generate new OTP
    const otpData = await OTP_MODEL.create({
        otp,
        userId: existuser._id
    })

    await otpData.save()

    // Delete previous OTP
    // await OTP_MODEL.deleteMany({
    //     userId: existuser._id
    // });

    // Generate new OTP
    // const otpData = await OTP_MODEL.create({
    //     otp,
    //     userId: existuser._id
    // });
    const html = `<div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 30px; text-align: center; background: #f5f7ff; border-radius: 15px;">

        <h1 style="color: #2563eb;">
            Time Pass OTP Verification 🔐
        </h1>

        <p style="font-size: 16px; color: #444; line-height: 1.7;">
            Hello ${existuser.username},
        </p>

        <p style="font-size: 15px; color: #555; line-height: 1.7;">
            We received a request to verify your email address.
            Please use the OTP below to complete your verification.
        </p>

        <div style="background: #ffffff; padding: 20px; margin: 25px 0; border-radius: 10px; border: 2px dashed #2563eb;">

            <h1 style="color: #2563eb; letter-spacing: 10px; margin: 0; font-size: 32px;">
                ${otp}
            </h1>

        </div>

        <p style="font-size: 15px; color: #555;">
            Your OTP is valid for <b>5 minutes</b>.
        </p>

        <p style="font-size: 14px; color: #e63946;">
            ⚠️ Please do not share this OTP with anyone.
        </p>

        <h3 style="color: #2563eb;">
            Stay Secure with Time Pass! 💙
        </h3>

        <p style="color: #888; font-size: 13px;">
            If you didn't request this OTP, please ignore this email.
        </p>

        <p style="color: #888; font-size: 13px;">
            Best Regards,<br>
            Team Time Pass
        </p>

    </div>`
    const info = await sendEmail(email, "Your otp Verification code", html)
    console.log(info.messageId);
    res.status(200).json({ message: `OTP is send to registered email ${hashedEmail}`, otp })
})


// Verify OTP

app.post("/verify-otp", async (req, res) => {
    try {
        const { otp, email } = req.body;

        const existUser = await USER_MODEL.findOne({ email });

        if (!existUser) {
            return res.status(404).json({
                message: "Email is not registered"
            });
        }

        const otpRecord = await OTP_MODEL.findOne({
            userId: existUser._id
        });

        // Check OTP record
        if (!otpRecord) {
            return res.status(404).json({
                message: "OTP not found. Please generate a new OTP."
            });
        }

        // Compare OTP
        if (String(otp) !== String(otpRecord.otp)) {
            return res.status(400).json({
                message: "Invalid OTP"
            });
        }

        // Check expiration (5 minutes)
        const currentTime = Date.now();
        const otpTime = new Date(otpRecord.createdAt).getTime();

        if (currentTime - otpTime > 5 * 60 * 1000) {
            return res.status(400).json({
                message: "OTP has expired"
            });
        }

        // Delete OTP after successful verification
        await OTP_MODEL.deleteOne({
            _id: otpRecord._id
        });

        return res.status(200).json({
            message: "OTP verified successfully"
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
});

// upload the file in cloudinary
app.post("/upload/profile",authentication,uploadImage.single("profilePicture"),async(req,res,next)=>{
    try {
        if(!req.file){
            return res.status(400).json({message:"Profile picture is required"})
        }
        const image = await uploadImage(req.file);

        console.log(image);

        const currentUser = await USER_MODEL.findById(req.userID)
        if(!currentUser){
            return res.status(404).json({message:"User not found"})
        }

        const result = await USER_MODEL.findByIdAndUpdate(req.userID,{profilePicture:image.url})

        res.status(200).json({message:"Profile Picture Upload Successfully"})
    } catch (error) {
        next(error)
    }
})

// Global Error Handlers
app.use((err, req, res, next) => {
    res.status(500).json({message:"Internal Server error from global error handler"})
})

// Start Server
const port = process.env.PORT || 8000;
app.listen(port, () => {
    console.log(`Server running on port:${port}`);
});
