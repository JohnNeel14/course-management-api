const jwt=require("jsonwebtoken");
const {JWT_USER_PASSWORD}=require("../config")
function userMiddleware(req,res,next){

    const token=req.headers.token;
    const decoded=jwt.verify(token,JWT_USER_PASSWORD);
     if(decoded){
        req.userid=decoded.id;
        next();
     }
     else{
        return res.json({
            "msg":"invalid cred"
        })
     }
}
module.exports={
    userMiddleware
}