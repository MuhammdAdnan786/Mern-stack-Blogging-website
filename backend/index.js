import express from "express";
import cors from "cors";
import userroutes from "./router/user.js"; // adjust path
import connect from "./connection.js";
import blogroutes from "./router/Blog-router.js";
import path from "path";

const app = express();

// connection db
connect();
app.use(cors());
app.use(express.json()); 
app.use(express.static(path.resolve('./static')))
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api", userroutes);
app.use("/",blogroutes);

app.listen(80, () => {
  console.log("The server is running at port 80!");
});
