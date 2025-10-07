import React, { useEffect, useState } from "react";
import Signin from "./pages/signin";
import { BrowserRouter, Route, Routes } from "react-router-dom"
import Signup from "./pages/singup";
import Layout from "./Layout";
import { ToastContainer } from "react-toastify";
import Increment from "./components/counter";
import { AdminRoute, UserRoute } from "./utils/user-admin";
import CreateBlog from "./pages/admin/newblog";
import Dashboard from "./pages/admin/dashboard";
import Home from "./pages/Home1";
import SpecificBlog from "./pages/Specificblog";
import Update from "./pages/admin/update";
import PagenotFound from "./pages/Pagenotfound";
export default function App() {

  return (
    <BrowserRouter>
      <Routes>
        {/* public  */}
        <Route path="/signin" element={<Signin />} />
        <Route path="/signup" element={<Signup />} />

        {/* User  */}
        <Route path="/" element={
          <UserRoute>
            <Home />
          </UserRoute>
        } />
     
     <Route path="/blog/:id" element={
          <UserRoute>
            <SpecificBlog />
          </UserRoute>
        } />

        <Route path="/admin" element={
          <AdminRoute>
            <Dashboard />
          </AdminRoute>
        } />
        {/* <Route path="/admin" element={<Dashboard/>} /> */}
        <Route path="/admin/newpost" element={
          <AdminRoute>
            <CreateBlog />
          </AdminRoute>
        } />

            <Route path="/admin/editpost/:id" element={
          <AdminRoute>
            <Update/>
          </AdminRoute>
        } />
        <Route path="*" element={<PagenotFound/>} />
       
      </Routes>
    </BrowserRouter>
  )
}



















