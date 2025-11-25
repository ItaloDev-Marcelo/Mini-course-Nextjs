import { Metadata } from "next"
//  posso deixar aqui para ser so local 
export const metadata: Metadata = {
   title: 'Home - Aula next JS do zero',
   description: 'Aprendendo Next JS do zero com Sujeito Programador!',
   openGraph: {
      title: 'Aprendendo Next Js com Sujeito no youtube!',
      description: 'Aprendendo Next JS do zero com Sujeito Programador!',
      // images: ['https://sujeitoprogramador.com/steve.png']
   },
   robots: {
     index: true,
     follow:true,
     nocache: true,
     googleBot: {
       index: true,
       follow: true,
     }
   }
}

export const revalidate = 60;

export default function Home() {
  const randomNumber = Math.random() * 10;

  return (
    <div>
      <h1>Pagina Home</h1>
      <h2>Numero Gerado: {randomNumber} </h2>
    </div>
  )
}