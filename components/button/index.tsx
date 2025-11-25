// SE NAO EXPESIFICAR ELE VIRA O SERVE COMPONENT SO AO USAR O 'USE CLIENT' ELE VIRA O CLIENT COMPONENT
'use client'
import { useState } from "react"

    
export const Button = () => {
    const [nome, setNome] = useState('Sujeito Programador');

    function handleChangeName() {
        setNome('Marcelo Silva')
    }
    
    return (
    <div>
        <button onClick={handleChangeName}>Alterar nome</button> 
        <br/>
        <h2>Nome:{nome}</h2>
    </div>
    )
}