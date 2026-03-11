

import React from 'react'
import products from './data'
import { useNavigate } from 'react-router-dom';

const Product = () => {
    console.log(products);
    const navigate= useNavigate()
    
  return (
    <div>
        <h1>Product page</h1>
      <ul>{products.map((item)=>(
        <li>{item.name},{ item.id}
        {/* <p>{ item.id}</p> */}
        <button onClick={() =>navigate(`${item.id}`)}>more details</button> <hr />
      
         </li>
       
      )) }
      </ul>
        </div>
  )
}

export default Product