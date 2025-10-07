import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { NavLink } from "react-router-dom";
import { icons } from "lucide-react"
import { X, Menu } from "lucide-react";

export default function Navbar() {
  const [isopen, setopen] = useState(false);
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const isAdmin = user.user.isAdmin;

 const ul=  document.querySelector("ul");

  return (
    <nav>
      <div className="logo"><img src="/logo.png" alt="" /></div>
      <ul className={`  ${isopen? "toggle ":""}`}>
        {isAdmin ? <>
          <li>
            <NavLink
              to="/"
              className={({ isActive }) => (isActive ? "active" : "")}
              end
            >
              Home
            </NavLink>
          </li>
          <li>

            <NavLink
              to="/admin"
              className={({ isActive }) => (isActive ? "active" : "")}
              end
            >
              Dashboard
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/admin/newpost"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              Create Blog
            </NavLink>
          </li>

        </> :
          <>
            <li>
              <NavLink to={"/"}>Home</NavLink>
            </li>
            <li>
              <NavLink to={"#"}>Contact Us</NavLink>
            </li>
            <li>
              <NavLink to={"#"}>Services</NavLink>
            </li>
          </>
        }
      </ul>
      <strong className="hamb" onClick={()=>setopen(!isopen)}>
       {isopen?  <X color="white"/> :<Menu color="white" />   }
      </strong>

    </nav>
  )
}