import React from 'react'
import Usefetch from './Usefetch'

const Home = () => {

  let {product} = Usefetch("https://fakestoreapi.com/Products")
  return (
    <div>
      <h1>Home - Total Product = {product.length}</h1>
      </div>
  )
}

export default Home