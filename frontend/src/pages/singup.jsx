import React, { useState, useEffect,  } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
const Signup = () => {
  const navigate=useNavigate();
    const [name,setname]=useState("");
    const [email,setemail]=useState("");
    const [password,setpassword]=useState("");
   const handledata = async (e) => {
  e.preventDefault();
  const item = { name, email, password };

  try {
    const res = await fetch("http://localhost:80/api/signup", {
      method: "POST",
      headers: {
       "Content-Type": "application/json",
      },
      body: JSON.stringify(item),
    });

    const data = await res.json();
    console.log("Response from server:", data);
   console.log(data.success);
    if (data.success) {
      toast.success(data.msg);
      navigate("/signin")
    } else {
      toast.error(data.msg);
    }
    setemail("");
    setname("");
    setpassword("")
  } catch (err) {
    console.error("Error in signup:", err);
    toast.error("Something went wrong");
  }
};

    return (
        <div className="signup">
            <div className="cart">
                <h1>Create An account</h1>
                <form action="" onSubmit={handledata}>
                    <div className="input-group">
                        <label htmlFor="name">Name</label>
                        <input type="text" id="name" required  onChange={(e)=>setname(e.target.value)} placeholder="Joe dow" />
                    </div>

                    <div className="input-group">
                        <label htmlFor="email">Email</label>
                        <input type="email" id="email" required onChange={(e)=>setemail(e.target.value)} placeholder="jeo@gmail.com" />
                    </div>

                    <div className="input-group">
                        <label htmlFor="pass">Password</label>
                        <input type="password" id="pass" required onChange={(e)=>setpassword(e.target.value)} placeholder="......." />
                    </div>
                    <div className="input-group">
                        <button type="submit">Sign Up</button>
                    </div>
                </form>
                <div className="text">
                    <span>Already have an account?  <Link to={"/signin"}>Log In</Link> </span>
                </div>
            </div>
            <ToastContainer/>
        </div>
    )
}

export default Signup;