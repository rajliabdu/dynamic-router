import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Product from './component/Product'
import Productdetails from './component/Productdetails'

function App() {


  return (
    <>
    <BrowserRouter>
        <Routes>
                <Route path='/product' element ={<Product />}/>
                <Route path ='/product/:id' element= {<Productdetails />} />
       
       </Routes>

    </BrowserRouter>
    </>
  )
}

export default App
