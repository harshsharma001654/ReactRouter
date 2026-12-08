import React, { useEffect, useState } from "react";
import { useLoaderData } from "react-router-dom";

export default function Github(){
    const data=useLoaderData()
    // const [data,setdata]=useState([]);
    // useEffect(()=>{
    //     fetch('https://api.github.com/users/octocat')
    //     .then(res=>res.json())
    //     .then(data=>{
    //         console.log(data);
    //         setdata(data);   
    //     })
    // },[])
    return (
        <div className="text-center text-3xl bg-gray-600 m-4 p-4
         text-white">Github followers:{data.followers}
         <img src={data.avatar_url} alt="Git picture" width={300}/>
         </div>
    )
}

export const githubinfo=async()=>{
    const res=await fetch('https://api.github.com/users/octocat')
    return res.json();
}