import React from "react";
import {Link}  from "react-router-dom";
export default function PagenotFound(){
    return (

        <div className="createblog">
            <h1>Page Not found!</h1>
            <div className="change">

            <Link to={"/"}>
            <button>Return to Home</button>
            </Link>
            </div>
        </div>
    )
}