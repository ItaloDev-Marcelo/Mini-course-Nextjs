import {PostInfo} from '@/app/posts/[id]/_components/post'
import { Suspense } from 'react';


export default async function DataPost({params}: {params: Promise<{id: string}>}) {

    const {id} = await params;
   

    return (
        <div>
            <h1 className='text-4xl font-bold text-center'>Post Details: {id}</h1>
            {/* suspense criar o load so nesse componente */}
            <Suspense fallback={<h1>Loading .....</h1>}>
                <PostInfo id={id}/>
            </Suspense>
        </div>
    )
}