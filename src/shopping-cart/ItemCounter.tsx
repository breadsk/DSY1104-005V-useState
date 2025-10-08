import { useState, type CSSProperties } from "react"

import './ItemCounter.css'

const styles:CSSProperties = {
                    backgroundColor: 'blue',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    padding: '8px 12px',
                    cursor: 'pointer',
                    margin: 5
                }

interface PropsInterCounter {                
    productName: string;
    quantity: number;
}

export const ItemCounter = ( { productName, quantity }:PropsInterCounter  ) => {
    
    const [ item , setItem ] = useState(quantity);

    const itemAdd = () => {
        setItem( item + 1);
    }

    const itemSubstract = () => {
        if(item === 1)return;
        setItem( item - 1);
    }    

    return (
        <section>
            <span>{ productName }</span>
            <button
                className="btn-add"
                onClick={ itemAdd }
            >+1</button>
            <span>Cantidad: { item }</span>
            <button
                className="btn-substract"
                onClick={ itemSubstract }
            >-1</button>
        </section>
    )
}


