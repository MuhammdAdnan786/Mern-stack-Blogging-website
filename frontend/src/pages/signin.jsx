import React, { useState, useEffect, } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { loginSuccess } from "../feature/auth/userauth";
import { ToastContainer, toast } from "react-toastify"
const Signin = () => {
    const navigate=useNavigate()
    const [password, setpassword] = useState();
    const [email, setemail] = useState();
    const item = { password: password, email: email }
    const dispatch = useDispatch();

    const sender = async (e) => {
        e.preventDefault();
        if (!password || !email) {
            return toast.success("All the fields are required", {
                position: "top-center",
            });
        }
        try {
            const res = await fetch("http://localhost:80/api/signin", {
                method: "POST",
                headers: {
                    'Content-Type': "application/json",
                },
                body: JSON.stringify(item),
            })
           setemail('');
           setpassword("");
            const data = await res.json();
            console.log(data.user)
            if (data.success) {
                dispatch(
                    loginSuccess({
                        user: data.user,          // user info from backend
                    })

                );
                navigate('/');
            } else {
                alert(data.msg);
            }
            console.log(data);
        } catch (err) {
            return toast.error(err);
        }
    }
    return (
        <div className="signup">
            <div className="cart">
                <h1>Log In your Account</h1>
                <form onSubmit={sender}>
                    <div className="input-group">
                        <label htmlFor="email">Email</label>
                        <input type="email" id="email" onChange={((e) => setemail(e.target.value))} placeholder="jeo@gmail.co" />
                    </div>

                    <div className="input-group">
                        <label htmlFor="pass">Name</label>
                        <input type="password" id="pass" onChange={((e) => setpassword(e.target.value))} placeholder="......." />
                    </div>
                    <div className="input-group">
                        <button type="submit">Log In</button>
                    </div>
                </form>
                <div className="text">
                    <span>Don't have an account?  <Link to={"/signup"}>Sign Up</Link> </span>
                </div>
            </div>
            {/* <ToastContainer/> */}
        </div>
    )
}

export default Signin;