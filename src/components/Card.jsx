import React from 'react'
import { useState } from "react"

const Card = ({ product }) => {
  const [count, setCount] = useState(0)
  return (
    <div className="min-w-[300px] w-full border border-gray-300 p-4 rounded-lg shadow-lg">
        <img className="w-full h-[250px] object-contain" src={product.image ? product.image : product.images[0]} alt="" />
        <h2 className="text-2xl font-semibold">{product.title}</h2>
        <p>{product.description}</p>
        <p className="text-red-600 font-medium my-4">{product.currency}{product.price}</p>
        <div>
          <button className="bg-green-400 w-[30px] rounded-l-[5px] cursor-pointer" onClick={() => setCount(pre => pre - 1)}>-</button>
          <input className="outline-none w-[40px] text-center" type="text" value={count}/>
          <button className="bg-red-600 w-[30px] rounded-r-[5px] text-white cursor-pointer" onClick={() => setCount(pre => pre + 1)}>+</button>
        </div>
        

    </div>
  )
}

export default Card
