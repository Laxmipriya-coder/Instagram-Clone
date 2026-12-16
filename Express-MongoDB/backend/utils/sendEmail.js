const transporter = require("../email/email");


const sendEmail = async (to, subject, html) => {
    try {
        const mailOptions = {
            form: process.env.EMAIL_USER,
            to: to,
            subject: subject,
            html: html
        }
        const info = await transporter.sendMail(mailOptions)
        console.log("Email Send Successfully" + " " + info.messageId);
        return {
            status: true,
            messageId: info.messageId
        }
    } catch (error) {
        console.log(error);
    }
}

module.exports = sendEmail