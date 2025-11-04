'use client'
import { useState } from "react";

// Estrutura principal de um componente
export default function Contador() {
    // Estado - nomeEstado, funçãoAtualizaEstado
    const [count, setCount] = useState(0);


    //Biblioteca vai renderizar o que estará dentro do return
    return (
        <>
            <input type="text" value ={count} />
            <button type="button" onClick={() => setCount(count-1)}>-</button>
            <button type="button" onClick={() => setCount(count+1)}>+</button>
        </>
    );          
}