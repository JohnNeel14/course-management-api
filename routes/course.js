const { Router}=require("express")
const courseRouter =Router()
const {usermodel,purchasemodel, coursemodel}=require("../db")
const { userMiddleware}=require("../middleware/user")

courseRouter.post("/purchase",userMiddleware,async(req,res)=>{
    
    const userid=req.userid;
    const courseid=req.body.courseid;

    const result=await purchasemodel.create({
        userid,
        courseid
    })
 
    ///  check left/// check whethre the user acutally paid to 
    res.json({
        "msg":"u got the course"
    })

})

courseRouter.get("/preview",async(req,res)=>{

  
    const courses=await coursemodel.find({});
    res.json({
        courses
    })

})

module.exports=
{
    courseRouter:courseRouter
}