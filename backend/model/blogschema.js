import mongoose from "mongoose";

const schema=new mongoose.Schema({
    file:{
        type:String,
    },
    title:{
        type:String,
    },
    description:{
        type:String,
    },
    auther:{
      type:String,
    }
    
},{timestamps:true});

const blog=mongoose.model("Blog",schema);

export default blog;