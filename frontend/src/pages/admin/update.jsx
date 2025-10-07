import React, { useState, useEffect, useRef } from "react";
import Navbar from "../../components/navigation";
import { useNavigate, useParams } from "react-router-dom";
import { toast, ToastContainer, } from "react-toastify"

export default function Update() {
    const navigate = useNavigate()
    const [title, settitle] = useState()
    const [description, setdescription] = useState();
    const [auther, setauther] = useState();

    const { id } = useParams();
    const [post, setpost] = useState();
    const [error, seterror] = useState("");
    const fetcher = async () => {
        try {
            const res = await fetch(`http://localhost/admin/editpost/${id}`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                }
            })
            const data = await res.json();
            if (!data) {
                return seterror("Something went wrong!");
            };
            setpost(data.post);
            settitle(data.post.title);
            setauther(data.post.auther);
            setdescription(data.post.description)

        } catch (err) {
            return seterror("Something went wrong!");
        }
    }
    const updater = async (e) => {
        e.preventDefault();
        // const [file, setfile] = useState();
        const file = "adnan.png";

        const item = { title, auther, description, file };
        try {
            const res = await fetch(`http://localhost/admin/editpost/${id}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(item)
            })
            const data = await res.json();
            console.log(data);
            if (!data) {
                return toast.error("Post not edit!", {
                    position: "top-center",
                })
            }
            if (!data.success) {
                return toast.error("Post not edit!", {
                    position: "top-center",
                })
            }
            toast.success("Post edit successfully!", {
                position: "top-center"
            })
           navigate("/admin")
        } catch (err) {
            toast.error("Something went wrong!", {
                position: "top-center"
            })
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
            <div className="createblog">
                {post ?
                    <>
                        <h1>Manipulate the post</h1>
                        <form onSubmit={updater} >
                            <div className="textgroup">
                                <label htmlFor="title">Title</label>
                                <input type="text" id="title" value={title} onChange={((e) => settitle(e.target.value))} placeholder="Enter title" />
                            </div>
                            <div className="textgroup">
                                <label htmlFor="auther">auther</label>
                                <input type="text" id="auther" value={auther} onChange={((e) => setauther(e.target.value))} placeholder="Enter description" />
                            </div>

                            <div className="image">
                                <label htmlFor="file">Choose file</label>
                                <div className="file">
                                    <input type="file" accept=".jpg,.jpeg,.png" id="file" placeholder="Enter auther name" />
                                    {/* {file && <img src="" className="previewimg" alt="img" />} */}
                                </div>
                            </div>

                            <div className="text">
                                <label htmlFor="des">Enter Description</label>
                                <textarea name="" value={description} id="des" onChange={((e) => setdescription(e.target.value))} placeholder="Start writing"></textarea>
                            </div>

                            <div className="textgroup">
                                <button type="submit">Update Blog</button>
                            </div>
                        </form>
                    </>
                    : <div>{error} </div>}
            </div>
            <ToastContainer />
        </>
    )
}