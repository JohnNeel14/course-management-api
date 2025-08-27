const express=require("express");
const app=express();
app.use(express.json());
require("dotenv").config()
const mongoose=require("mongoose");
const jwt=require("jsonwebtoken");
const { userRouter } = require("./routes/user");

const{courseRouter}=require("./routes/course");
const { adminRouter } = require("./routes/admin");



app.use("/api/v1/user/",userRouter)
app.use("/api/v1/course/",courseRouter)
app.use("/api/v1/admin/",adminRouter)


async function main() {
        console.log("bef");
        
        await mongoose.connect(process.env.MONGO_URL)
        console.log("after");
    
app.listen(3000);
}
main();