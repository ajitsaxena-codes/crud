const { User } = require("../Model/userSchema")

const isloggedIn=async(req,res,next)=>{
    try {
    const jwt=require("jsonwebtoken")
    const {token}=req.cookies
    const decoded=jwt.verify(token,process.env.SECRET_KEY)

    const findUser=await User.findById(decoded.id)
    if(!findUser){
        throw new Error("user not find")
    }
    console.log(findUser)
    req.user=findUser
    next()
        
    } catch (error) {
        res.json({
            error:error.message
        })
    }

}
module.exports={
    isloggedIn
}