const express=require("express")
const router=express.Router()
const validator=require("validator")
const bcrypt=require("bcrypt")
const { User } = require("../Model/userSchema")
const jwt=require("jsonwebtoken")
const { isloggedIn } = require("../middleware/isLoggedIn")

router.post("/signup",async(req,res)=>{
    try {
        const {name,email,password}=req.body
        if(!name||!email||!password){
            throw new Error("pls fill all feilds")
        }
        const hashPass=await bcrypt.hash(password,10)

        const createUser=await User.create({name,email,password:hashPass})

        res.json({
            msg:"create successful",
            data:createUser
        })
        
    } catch (error) {
        res.json({
            msg:error.message
        })
        
    }
})

router.post("/login",async(req,res)=>{
    try {
        const {email,password}=req.body
        const findUser=await User.findOne({email})
        if(!findUser){
            throw new Error("invalid user")
        }

        const token=jwt.sign({id:findUser._id},process.env.SECRET_KEY,{expiresIn:"1d"})
    
        res.cookie("token",token,{
            maxAge:24*60*60*1000
        })
        .json({
            msg:"login successfull",
            data:findUser
        })
        
    } catch (error) {
        res.json({
            error:error.message
        })   
    }
    router.post("/logout",async(req,res)=>{
        try {
            res.clearCookie("token").json({
                msg:"logout successfull"
            })
            
        } catch (error) {
            res.json({
                error:error.message
            })
        }
    })
})
router.get("/me",(req,res)=>{
    res.json({
        msg:"ok i am valid user"
    })
})

module.exports={
    userRouter:router
}