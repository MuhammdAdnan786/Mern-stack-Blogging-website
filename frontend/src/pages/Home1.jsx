import React, { useState, useEffect } from "react";
import { Link, Outlet, useParams } from "react-router-dom";
import Layout from "../Layout";
import Navbar from "../components/navigation";
import { toast, ToastContainer } from "react-toastify";


const Home = () => {
    const [data, setdata] = useState("");
    const [addclass,setclass]=useState();
    const getData = async () => {
        try {
            const res = await fetch("http://localhost/blog", {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                }
            })
            const result = await res.json();
            if (!result.succes) {
                console.log("Error");
            }
            setdata(result.post);
        } catch (err) {
            console.log(err);
        }
    }
    function hover(index){
         setclass(index);

    }
     function nothover(){
         setclass(null);

    }
    useEffect(() => {
        getData();
    }, [])
    return (
        <>
            <header>
                <Navbar />
            </header>
            <div className="homepage">
                <div className="herosection">
                    <img src="/recent-5.jpg" alt="" />
                    <div className="content">
                        <h1>Raise Every Day</h1>
                        <h3>As we know Life is too Short</h3>
                        <h3>Be focused!</h3>
                    </div>
                </div>
                <article>
                    <h1>Read our Blogs to Grow</h1>
                    <div className="cards">
                        {data ? data.map((post, index) => (
                            <Link to={`/blog/${post._id}`} key={post._id} className="box" onMouseOver={()=>hover(index)} onMouseOut={nothover}>
                          <      img src={`http://localhost/${post.file}`} alt="" />
                                <div className={`${addclass===index? "newclass" :"para "}`} >
                                    <hr />
                                <h1>{post.title}</h1>
                                <p>Click to Read in Detail</p>
                                </div>
                            </Link>
                        )) :
                            <></>}
                      
                   </div>
                </article>
            </div>
        </>

    )
}


export default Home