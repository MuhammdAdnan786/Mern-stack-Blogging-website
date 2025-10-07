import React, { useState, useEffect } from "react";
import Navbar from "../../components/navigation";
import { useNavigate } from "react-router-dom";

export default function CreateBlog() {
    const navigate=useNavigate()
    const formdata=new FormData()
    const [title, settitle] = useState()
    const [description, setdescription] = useState();
    const [auther, setauther] = useState();
    const [file, setfile] = useState();
    const [showfile,setimg]=useState();
    formdata.append("title",title);
    formdata.append("auther",auther);
    formdata.append("description",description);
    formdata.append("file",file)
    function change(e) {
        e.preventDefault();
        setfile(e.target.files[0]);
        const img = e.target.files[0];
        setimg(URL.createObjectURL(img));
    }
    async function sender(e) {
        e.preventDefault();
    
        try {

            const res = await fetch("http://localhost:80/blog", {
                method: "POST",
                
                body: formdata,
            })
            const data = await res.json();
            if(data.success){
                navigate("/");
            }
        } catch (err) {
            console.log(err);
        }
    }

    return (
        <>
            <header>

                <Navbar />
            </header>
            <div className="createblog">
                <h1>Create a new blog</h1>
                <form onSubmit={sender} >
                    <div className="textgroup">
                        <label htmlFor="title">Title</label>
                        <input type="text" id="title" name="title" onChange={((e) => settitle(e.target.value))} placeholder="Enter title" />
                    </div>

                    <div className="textgroup">
                        <label htmlFor="auther">Auther</label>
                        <input type="text" id="auther" name="auther" onChange={((e) => setauther(e.target.value))} placeholder="Enter auther name" />
                    </div>
                    <div className="image">
                        <label htmlFor="file">Choose file</label>
                        <div className="file">
                            <input type="file" name="file" onChange={change} accept=".jpg,.jpeg,.png" id="file" placeholder="Enter auther name" />
                            {file && <img src={showfile}  className="previewimg" alt="" />}
                        </div>
                    </div>

                    <div className="text">
                        <label htmlFor="des">Enter Description</label>
                        <textarea name="description" id="des" onChange={((e) => setdescription(e.target.value))} placeholder="Start writing"></textarea>
                    </div>

                    <div className="textgroup">
                        <button type="submit">Create Blog</button>
                    </div>
                </form>
            </div>
        </>

    )
}