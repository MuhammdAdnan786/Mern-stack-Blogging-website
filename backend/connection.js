import mongoose from 'mongoose';

const connect =async ()=>{
    await mongoose.connect("mongodb://localhost:27017/blogging");
    console.log("Mongodb is connected successfuly");
}

export default connect