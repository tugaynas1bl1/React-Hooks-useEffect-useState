import React from 'react'
import Card from './components/Card'
import { useState, useEffect } from "react" // useState instead let
import Loading from './components/Loading'
// we have two types of components in react
// class based and functional based components
// class based is writen by class 

const App = () => {
  // let email = "" // this is not accurate to use let in react
  // const [searchTerm, setSearchTerm] = useState() // it's undefined
  const [searchTerm, setSearchTerm] = useState("") // it is string
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(false)

  const getProducts = async () => {
    try {
      setLoading(true)
      const res = await fetch(searchTerm.length >= 3 ? `https://ilkinibadov.com/api/v1/search?searchterm=${searchTerm}`  : "https://ilkinibadov.com/api/v1/products")
      
      const data = await res.json()
      if (res.ok){
        setProducts(searchTerm.length >= 3 ? data.content : data.products)
      }
      
    } catch (error) {
      console.error(error)
    }
    finally{
      setLoading(false)
    }
  }
  
  useEffect (() => {
    getProducts()
  }, [searchTerm])

  return (
    <> {/* fragment is used when there are lots of divs. */}
      {/*<h2>{searchTerm}</h2>   */ }
      <div className='w-full flex justify-center py-5'>
        <input className="border border-zinc-300 p-3 min-w-[300px] outline-none" type="text" placeholder="Search for any product..." onChange={(e) => {
            setSearchTerm(e.target.value)

        }} />
      </div>

      {
        loading ? <Loading/> :
          <div className="w-full min-h-screen  h-fit grid grid-cols-4 gap-5 p-5">
              {products.map(p => <Card key={p._id} product={p}/>)} {/* if there is mapping always use key */}
              {/* {products.map((p, index) => <Card key={index} product={p}/>)} */}
          </div>
      }
    </>
  )
}

export default App
