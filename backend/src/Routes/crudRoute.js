const express=require("express")
const { Blog } = require("../Model/crudSchema")
const router=express.Router()

router.post("/create",async(req,res)=>{
    try {
        const {blogName,content}=req.body
        if(!blogName||!content){
            throw new Error("fill all feild..")
        }
        const createBlog=await Blog.create({blogName,content})
        res.json({
            msg:"create successfull",
            data:createBlog
        })
        
    } catch (error) {
        error:error.message
    }
})

router.get("/allblogs",async(req,res)=>{
    try {
        const allblogs=await Blog.find()
        res.json({
            msg:"done",
            data:allblogs
        })
        
    } catch (error) {
        
    }
})


router.get("/blog/:id",async(req,res)=>{
    try {
        const {id}=req.params
        const findblog=await Blog.findById(id)
        res.json({
            msg:"done",
            data:findblog
        })
        
    } catch (error) {
        
    }
})


router.patch("/update/:id",async(req,res)=>{
    try {
        const {id}=req.params
        const {blogName,content}=req.body
        const updateBlog=await Blog.findByIdAndUpdate(id,{blogName,content},{runValidators:true,returnDocument:"after"})
        res.json({
            msg:"done",
            data:updateBlog
        })
    } catch (error) {
        
    }
})

router.delete("/delete/:id",async(req,res)=>{
    try {
        const {id}=req.params
        const deleteBlog=await Blog.findByIdAndDelete(id)
        res.json({
            msg:"delete done",
            data:deleteBlog
        })
        
    } catch (error) {
        
    }
})


module.exports={
    crudRouter:router
}