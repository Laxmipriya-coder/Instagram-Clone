const JWT = require("jsonwebtoken");

const authentication = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if(!token) return res.status(404).json({message:"NO Token Provided"})
    JWT.verify(token, process.env.JWT_SECRET, (err, decoded) => {
      if (err) {
        if (err.name === "TokenExpiredError")
          return res
            .status(401)
            .json({ message: "your token is expired", status: false });
        if (err.name === "JsonWebTokenError")
          return res
            .status(401)
            .json({ message: "Malware token", status: false });
      }
      if (err || !decoded) return res.status(401).json({ message: "Invalid token", status: false });
      req.userID=decoded.userid
      next()
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

module.exports=authentication
