import mongoose, { mongo } from "mongoose";
import { INTEGER } from "sequelize";

const userSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    age:{
        type:Number,
        required:true
    }
})

export default mongoose.model("users",userSchema);