// Multer is a Node.js tool (middleware) for Express that reads files and form data sent from a user's 
// browser or app so your server can save or use them

// multer convert the buffer into blob object and send to the req.file

const multer = require("multer");

const upload = multer(
    {
        storage:multer.memoryStorage()
    }
)


module.exports = upload