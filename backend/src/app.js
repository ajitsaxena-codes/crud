require("dotenv").config()
const express=require("express")
const app=express()
const mongoose=require("mongoose")
const { userRouter } = require("./Routes/userRoute")
const cp=require("cookie-parser")
const cors=require("cors")
const { crudRouter } = require("./Routes/crudRoute")

app.use(cors({
    origin:["http://localhost:5173"],
    credentials:true
}))
app.use(cp())
app.use(express.json())
app.use("/api/user",userRouter)
app.use("/api/user",crudRouter)
mongoose.connect(process.env.Db_URL)
.then(()=>{
    console.log("Db connected..")

 app.listen(8080,()=>{
        console.log("server is running....")
    })
})
