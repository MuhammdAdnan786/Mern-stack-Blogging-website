import express from "express"
import User from "../model/userauth.js";
import bcrypt from "bcrypt"
export async function signin(req, res) {

    try {
        const { password, email } = req.body;
        console.log(req.body);
        const user = await User.findOne({ email });
        if (!user) {
            return res.json({ success: false, msg: "User not found!", status: 404 })
        }
        const ismatch=await bcrypt.compare(password,user.password);
        if(!ismatch) {
            return res.json({ success: false, status: 400, msg: "Wrong password!" })
        }
        return res.json({ success: true, status: 200, msg: "user found!", user: user });
    } catch (err) {
        return res.json({ success: false, status: 400, msg: "somthing went wrong!" });
    }


}


export async function signup(req, res) {
    try {
        const { name, email, password } = req.body;
        
        // Validate required fields
        if (!name || !email || !password) {
            return res.status(400).json({ 
                msg: "All fields are required", 
                status: 400, 
                success: false 
            });
        }

        const existuser = await User.findOne({ email });
        console.log(existuser);
        
        if (existuser) {
            return res.status(400).json({ 
                msg: "User already exists", 
                status: 400, 
                success: false 
            });
        }

        // Fix: Create a new variable for hashed password
        const hashedPassword = await bcrypt.hash(password, 10);
        
        const createduser = await User.create({ 
            name, 
            email, 
            password: hashedPassword 
        });
        
        if (!createduser) {
            return res.status(400).json({ 
                msg: "User not created!", 
                success: false, 
                status: 400 
            });
        }
        
        return res.status(201).json({ 
            success: true, 
            msg: "User created successfully!", 
            status: 201,
            user: {
                id: createduser._id,
                name: createduser.name,
                email: createduser.email
            }
        });
        
    } catch (err) {
        console.error("Signup error:", err); // Add detailed error logging
        return res.status(500).json({ 
            msg: "Server error", 
            status: 500, 
            success: false,
            error: err.message // Include error message for debugging
        });
    }
}

// export default {signin,signup}