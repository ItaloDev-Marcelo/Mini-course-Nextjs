'use client'

import { useState, useEffect } from "react"

export default function PageTest() {
   const [posts, setPosts] = useState([])

   useEffect(() => {
    fetch('https://dummyjson.com/posts')
    .then(res => res.json())
    .then(data => setPosts(data.posts))
   }, [])
   return (
       <div>
            <h1 className='text-center mt-5 mb-2 font-bold text-3xl'>Client page </h1>
            
            <button onClick={() => alert('TEEEST!')}>TEST</button>
            <div className='flex flex-col gap-4 '>
                {posts.map((post: any) => (
                    <div key={post.id} className="bg-gray-200 p-4 rounded-md">
                        <h2 className='font-bold'>{post.title}</h2>
                        <p>body{post.body}</p>
                    </div>
                ))}
            </div>
        </div>
   )
}