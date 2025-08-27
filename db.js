const mongoose=require("mongoose");
// const { email, string, number, object } = require("zod");
const Schema=mongoose.Schema;
// const ObjectId=mongoose.ObjectId;
const ObjectId = mongoose.Schema.Types.ObjectId;



const userSchema=new Schema({
    email:{type:String,unique:true},
    password:String,    
    firstname:String,
    lastname:String

})

const adminSchema=new Schema({
     email:{type:String,unique:true},
    password:String,    
    firstname:String,
    lastname:String 

})

const courseSchema=new Schema({
    title:String,
    description:String,
    price:Number,
    imageurl:String,
    createrid:ObjectId



})

const purchaseSchema=new Schema({
  
    userid:ObjectId,
    courseid:ObjectId,

})

const usermodel=mongoose.model("user",userSchema);
const adminmodel=mongoose.model("admin",adminSchema);
const coursemodel=mongoose.model("course",courseSchema);
const purchasemodel=mongoose.model("purchase",purchaseSchema);
// usermodel.create()
module.exports={
    usermodel,
    adminmodel,
    coursemodel,
    purchasemodel,


}