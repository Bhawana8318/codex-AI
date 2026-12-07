import mongoose from "mongoose";
  

//user name authentication model using firebase uid as unique identifier         
const userSchema=new mongoose.Schema({
    firebaseUid:{
        type:String,
        unique:true
    },
    name:String,
    email:String,
    avatar:String,
    plan:{
        type:String,
        default:"free"
    },
    credits:{
        type:Number,
        default:100
    },
    totalCredits:{
        type:Number,
        default:100
    },
    planExpiresAt:Date

},{
    timestamps:true
})

const User=mongoose.model("User",userSchema)
export default User