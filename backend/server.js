require("dotenv").config()
const express=require("express")
const cors=require("cors")
const publicRoute = require("./routes/public.routes")
const usersRoute = require("./routes/usersRoute.routes")
const authentication = require("./middlewares/authentication")
const { connectDB } = require("./config/db")


const app=express()
app.use(express.json())
app.use(cors({
    origin:"http://localhost:5173"
}))

app.get("/health",(req,res)=>{
    res.status(200).json({message:"Server health is good."})
})

app.use("/v1",publicRoute)
app.use("/posts",authentication,usersRoute)

const port = process.env.PORT || 8000
connectDB().then(() => {
    app.listen(port,()=> console.log(`Server is Running on port : ${port}`));
}).catch((error) => {
    console.error("Server startup failed:", error.message);
    process.exit(1);
});
