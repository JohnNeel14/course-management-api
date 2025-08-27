const {Router}=require("express");
const userRouter= Router()
const bcrypt=require("bcrypt");
const {usermodel, purchasemodel, coursemodel}=require("../db")
const jwt=require("jsonwebtoken")
const {JWT_USER_PASSWORD}=require("../config");
const { userMiddleware } = require("../middleware/user");

userRouter.post("/signup",async(req,res)=>{

    const{email,password,firstname,lastname}=req.body;
    const hashedpassword=await bcrypt.hash(password,5);
  try{
      await usermodel.create({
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
userRouter.post("/signin",async (req,res)=>{


   const {email,password}=req.body;
  
  try{
     const user=await usermodel.findOne({
    email:email
   })

   const dehash=await bcrypt.compare(password,user.password);
     if(dehash){ 

    const token=jwt.sign({id:user._id},JWT_USER_PASSWORD);
   // localStorage.setItem(token,token);
    res.json({
        "token":token
    })

   }
  }
  catch(e){
    console.log(e);
    res.json({
        "msg":"no user found"
    })
    
  }

})
userRouter.get("/purchases",userMiddleware,async(req,res)=>{

  const currentid=req.userid;
  const purchases=await purchasemodel.find({
    userid:currentid
  }) 

  const coursedata=await coursemodel.find({
    _id:{ $in: purchases.map(x=>x.courseid)}
  })
    res.json({
        "msg":"ur coruses",
        purchases,coursedata
    })

})
module.exports={
    userRouter:userRouter
}