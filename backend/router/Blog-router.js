// router/Blog-router.js
import express from "express";
import { bloghandler,Fetcher,specificPost,Edit,Delete } from "../controller/bloghandler.js";  // include .js
import upload from "../controller/upload.js";

const blogroutes = express.Router();
blogroutes.post("/blog",upload.single("file"), bloghandler);

blogroutes.get("/blog",Fetcher);
blogroutes.get('/blog/:id',specificPost);
blogroutes.get('/admin/editpost/:id',specificPost);

blogroutes.post('/admin/editpost/:id',Edit);
blogroutes.delete('/blog/:id',Delete);


export default blogroutes;
