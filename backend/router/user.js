import express from "express";
const userroutes=express.Router();
import { signup ,signin} from "../controller/user.js";
// import signin from "../controller/user.js"

userroutes.post("/signup",signup)

userroutes.post('/signin',signin)

export default userroutes;