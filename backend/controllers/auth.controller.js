
const { USER_MODEL } = require("../model/user.model");
const JWT = require("jsonwebtoken");
const bcrypt = require("bcrypt");

const SALT_ROUNDS = 10;
const JWT_SECRET = process.env.JWT_SECRET;

// Register Controller
const register_controller = async (req, res) => {
  try {
    const { username, age, email, password, gender, profile_url } = req.body;

    if (!username || !age || !email || !password || !gender) {
      return res.status(400).json({ message: "Insufficient data" });
    }

    const isEmailExist = await USER_MODEL.findOne({ email });

    if (isEmailExist) {
      return res.status(409).json({
        message: "Email is already registered"
      });
    }
    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

    // Store user in MongoDB
    const newUser = await USER_MODEL.create({ username, age, email, password: hashedPassword, gender, profile_url });

    return res.status(201).json({ message: "Registered successfully", });

  }
  catch (error) {
    console.log("Register Error:", error);

    return res.status(500).json({
      message: "Internal server error"
    });
  }
};

// Login Controller

const login_controller = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required"
      });
    }

    const currentUser = await USER_MODEL.findOne({ email });

    if (!currentUser) {
      return res.status(404).json({ message: "Email is not registered" });
    }

    const isMatch = await bcrypt.compare(password, currentUser.password);

    if (!isMatch) {
      return res.status(400).json({
        message: "Password is incorrect"
      });
    }

    const token = JWT.sign(
      { userid: currentUser._id },
      JWT_SECRET,
      { expiresIn: "1h" }
    );

    // 5. Send response
    return res.status(200).json({
      message: "Login successfully",
      token
    });

  } catch (error) {
    console.log("Login Error:", error);

    return res.status(500).json({
      message: "Internal server error"
    });
  }
};


const token_verify_controller = (req, res) => {
  try {
    const token = req.headers.authorization.split(" ")[1]
    JWT.verify(token, JWT_SECRET, (err, decoded) => {
      if (err) {
        if (err.name === "TokenExpiredError") return res.status(401).json({ message: "your token is expired", status: false })
        if (err.name === "JsonWebTokenError") return res.status(401).json({ message: "Malware token", status: false })
      }
      console.log(decoded);
      res.status(200).json({ message: "token received", status: true })
    })


  } catch (error) {
    res.status(500).json({ message: "Internal server error" })
  }

}

module.exports = { register_controller, login_controller, token_verify_controller };
