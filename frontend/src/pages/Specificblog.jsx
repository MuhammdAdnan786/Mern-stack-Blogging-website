import React, { useState, useEffect } from "react";
import Navbar from "../components/navigation";
import { useParams } from "react-router-dom";


const SpecificBlog = () => {
    const [post, getpost] = useState();
    const param = useParams();

    console.log(param.id)
    const fetcher = async () => {
        try {
            const res = await fetch(`http://localhost/blog/${param.id}`)
            const data = await res.json();
            if (!data.succes) {
                console.log("Data not fetched!");
            }
            // console.log(data.post);
            getpost(data.post)

        } catch (err) {
            console.log(err);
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
            <div className="specific-blog">
                {post ? <div className="blog">
                    <div className="image">
                    <img src={`http://localhost/${post.file}`} alt="Madinah" />
                    </div>

                    <h1>{post.title}</h1>
                    <p>{post.description}</p>
                </div>:<div>Loading the Post!</div>}
            </div>
          
        </>
    )
}
export default SpecificBlog;