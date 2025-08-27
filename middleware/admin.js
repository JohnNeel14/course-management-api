const jwt=require("jsonwebtoken");
const {JWT_ADMIN_PASSWORD}=require("../config")
function adminMiddleware(req,res,next){

    const token=req.headers.token;
    const decoded=jwt.verify(token,JWT_ADMIN_PASSWORD);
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
    adminMiddleware
}