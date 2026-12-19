const mongoose=require("mongoose")
const crudSchema=new mongoose.Schema({

    blogName:{
        type:String,
        maxLength:30,
        minLength:2,
        required:true
    },
    content:{
        type:String,
        required:true
    }

})

const Blog=mongoose.model("blog",crudSchema)

module.exports={
    Blog
}