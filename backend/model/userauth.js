import mongoose from "mongoose";
const userSchema = new mongoose.Schema({
    name: {               // lowercase field name
        type: String,
        required: true,
        trim: true,
    },
    email: {              // lowercase
        type: String,
        required: true,
        unique: true
    },
    password: {           // store as string (hash it before saving)
        type: String,
        required: true,
    },
    isAdmin: {
        type: Boolean,
        default: false,
    },
}, { timestamps: true });

const User = mongoose.model("User", userSchema);
export default User;
