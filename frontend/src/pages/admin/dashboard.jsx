import React, { useState, useEffect } from "react";
import Navbar from "../../components/navigation";
import { Link, useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";

export default function Dashboard() {
    const [data, setdata] = useState();
       const navigate = useNavigate()
   
    const [addclass, setclass] = useState();
    const fetcher = async () => {
        try {
            const res = await fetch("http://localhost:80/blog", {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                }
            })
            const datajson = await res.json();
            if (!datajson) {
                return null;
            }
            console.log(datajson.post)
            setdata(datajson.post);
        } catch (err) {
            console.log("something went wrong!");
        }
    }
    function hover(index) {
        setclass(index);
    }
    function nothover() {
        setclass(null);
    }
    async function remover(id){
      try{
        const res=await fetch(`http://localhost/blog/${id}`,{
            method:"DELETE",
            headers:{
                "Content-Type":"application/json",
            }

        })
        const data=await res.json();
        if(!data.success){
          return  toast.error(data.msg,{
                position:"top-center"
            })
        }
        toast.success(data.msg,{
            position:"top-center"
        })
        fetcher();
      }catch(err){

      }
    }
    useEffect(() => {
        fetcher();
    }, [])
    return (
        <>
            <header>
                
                <Navbar />
            </header>
            <div className="main">
                <article>
                    <h1>Welcome Back Admin </h1>
                    <div className="cards">
                        {data ? data.map((post, index) => (
                            <div className="box">
                            <Link to={`/blog/${post._id}`} key={post._id} className="box" onMouseOver={() => hover(index)} onMouseOut={nothover}>
                                <      img src="/madinah1.jpg" alt="" />
                                <div className={`${addclass === index ? "newclass" : "para "}`} >
                                    <hr />
                                    <h1>{post.title}</h1>
                                </div>  
                            </Link>
                            <div className="change">
                                <Link to={`/admin/editpost/${post._id}`}>
                                   <button type="submit">Edit</button>
                                </Link>
                                   <button type="button" onClick={(()=>remover(post._id))}>Delete</button>
                            </div>
                            </div>
                        )) :
                            <></>}

                    </div>
                </article>
            </div>
                <ToastContainer/>
        </>
    )
}