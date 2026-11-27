const express=require("express")
const cors=require("cors")
const publicRoute = require("./routes/public.routes")

const app=express()
app.use(express.json())
app.use(cors({
    origin:"http://localhost:5173"
}))

app.get("/health",(req,res)=>{
    res.status(200).json({message:"Server health is good."})
})

// Routes

app.use("/v1",publicRoute)



app.listen(8090,()=>{
    console.log("server is running");
})