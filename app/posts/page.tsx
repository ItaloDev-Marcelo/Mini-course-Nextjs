// SERVER COMPONENTS - CLIENT COMPONENTS
// PARA TRASNFORMAR EM CLIENT DEVO EXPORT O 'USE CLIENT'    
// 'use client'
// server component não pode usar o useState e useEffect
// import {Button} from '@/components/button'
import Link from 'next/link'

export interface PostProps {
    id: number;
    title: string;
    body: string;
    userId: string
}

interface ResponseProps  {
    posts: PostProps[];
}

// TEMBEM POSSO CRIAR UM REVALIDATE EM UM COMPONENT SEPARADO    

export const revalidate = 60;

export default async function PostPage() {
    const response  = await fetch('https://dummyjson.com/posts',{
        cache: 'force-cache',
        next: {
            revalidate: 60
        }
    });
    const data: ResponseProps = await response.json();
    console.log(data.posts)

    async function handleFetchPosts() {
        'use server'
        // so aparece no terminal 
        console.log('OLHA QUEM VOLTOU')
    }

      async function handleSearchUser(formdata:FormData) {
        'use server'
        const userId = formdata.get("userId")
        const response  = await fetch(`https://dummyjson.com/posts/user/${userId}`);
        const data: ResponseProps = await response.json();
        console.log(data)
    }





    return (
        <div>
            <h1 className='text-center mt-5 mb-2 font-bold text-3xl'>Todos os posts</h1>
            {/* <Button /> */}
            <button onClick={handleFetchPosts}>CLICK HERE</button>
            <form className='flex gap-2 my-4' action={handleSearchUser}>
                <input type='text' name='userId' placeholder='User ID' className='border-gray-200'/>
                <button type='submit' className='bg-blue-500 text-white'>Buscar usuário</button>
            </form>
            <div className='flex flex-col gap-4 '>
                {data.posts.map((post) => (
                    <div key={post.id} className="bg-gray-200 p-4 rounded-md">
                        <h2 className='font-bold'>{post.title}</h2>
                        <p>body{post.body}</p>
                        <Link href={`/posts/${post.id}`} className='font-bold text-red-500'>Access Post</Link>
                    </div>
                ))}
            </div>
        </div>
    )
}


// SERVER COMPONENTS > CLIENT COMPONENTS POSSO TER OS DOIS FUNCIONANDO JUNTOS 