

import React from 'react'
import { useParams } from 'react-router-dom'
import products from './data'

const Productdetails = () => {
  const {id} = useParams()
  // console.log(useParams());
  const data = products.find((item)=>item.id == id)

  
  return (
    <div>
      <h1>Productdetails {id}</h1>
      {data ?(

        <ul>
<li>item name:{data.name}</li>
<li>item price:{ data.price}</li>

<li>item color: { data.color}</li>

        </ul>
      ):(
        <p>product not found</p>
      )
      
      
      }
      </div>
  )
}

export default Productdetails