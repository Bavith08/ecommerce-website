import { useState } from 'react'
import './App.css'
import Home from './assets/Home'
import AllProducts from './assets/AllProducts'
import "../node_modules/bootstrap/dist/css/bootstrap.min.css"
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import ShopNow from './assets/ShopNow'
import CategoriesProduct from './assets/CategoriesProduct'

function App() {

  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/allProducts' element={<AllProducts/>}/>
          <Route path='/shopNow/:id' element={<ShopNow/>}/>
          <Route path='/categoriesProduct/:category' element={<CategoriesProduct/>}/>
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
