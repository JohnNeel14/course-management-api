const {Router}=require("express");
const adminRouter=Router();
const {adminmodel, coursemodel}=require("../db");
const bcrypt=require("bcrypt");
const jwt=require("jsonwebtoken");
const {JWT_ADMIN_PASSWORD}=require("../config")
const {adminMiddleware}=require("../middleware/admin")

adminRouter.post("/signup",async(req,res)=>{
    const{email,password,firstname,lastname}=req.body;
    const hashedpassword=await bcrypt.hash(password,5);
  try{
      await adminmodel.create({
        
        email,
        password:hashedpassword,
        firstname,
        lastname,
    })

    res.json({
        "msg":"signup succeded"
    })
  }
  catch(e){
      console.log(e);
    res.json({
      
        "msg":"invalid credentials"
    })
  }

   

})
adminRouter.post("/signin",async(req,res)=>{

    const {email,password}=req.body;
    const admin=await adminmodel.findOne({
        email:email
    })
    if(!admin){
        return res.json({
            msg:"invalid email"
        })
    }
    try{
   const  compare=await bcrypt.compare(password,admin.password)
   if(!compare){
    return res.status(403).json({
        msg:"invalid password"
    })
   }
    const token=jwt.sign({id:admin._id},JWT_ADMIN_PASSWORD);
    res.json({
        "token":token
    })
   }
   catch(e){
    res.json({
        "msg":"wrong inputs"
    })
   }

})
adminRouter.post("/course",adminMiddleware,async(req,res)=>{
    const {title,description,price,imageurl}=req.body;


    const adminId=req.userid;
   const course= await coursemodel.create({
        title,
        description,
        price,
        imageurl,
        createrid:adminId

    })
    res.json({
        "msg":"course created",
        "course ID":course._id  
    })

})
adminRouter.put("/course",adminMiddleware,async(req,res)=>{
const {title,description,price,imageurl,courseid}=req.body;


    const adminId=req.userId;
 try{
      const course= await coursemodel.findOneAndUpdate({
        _id:courseid,
        createrid:adminId

   },{
        title,
        description,
        price,
        imageurl,
        createrid:adminId

    })
    res.json({
        "msg":"course updated",
        "course ID":course._id  
    })
 }
catch(e){
     console.log(e);
    res.json({
        "msg":"invalid user",
       
        
    })
}
})
adminRouter.get("/course/bulk",adminMiddleware,async(req,res)=>{
const adminid=req.userid;

    const course= await coursemodel.find ({
    createrid:adminid

   })

    res.json({
        "msg":"courses",
        "courses":course  
    })

})

module.exports={
    adminRouter:adminRouter
}