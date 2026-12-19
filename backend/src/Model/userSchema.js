const mongoose=require("mongoose")
const validator =require("validator")
const userSchema=new mongoose.Schema({
    name:{
        type:String,
        maxLength:30,
        minLength:2,
        required:true
    },
    email:{
        type:String,
        maxLength:30,
        required:true,
        unique:true,
        validate:{
            validator:(data)=>validator.isEmail(data),
            message:"{VALUE} is not a valid mail"
        },
    },
    password:{
        type:String,
        required:true
    }
})
const User=mongoose.model("User",userSchema)

module.exports={
    User
}