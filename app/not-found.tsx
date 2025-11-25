import Link from 'next/link';

export default function NotFound() {
    return (
        <div className='flex flex-col items-center justify-center min-h-screen'>
            <h1 className='text-center font-bold my-9 text-6xl '>404 - Page Not Found</h1>
            <p>Sorry this page didnt exist</p>
            <Link href='/'>Go back to homepage!</Link>
        </div>
    )
}