import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar/Navbar'
import { BrowserRouter, Routes, Route} from 'react-router-dom'
import Shop from './Pages/Shop'
import ShopCategory from './Pages/ShopCategory'
import Product from './Pages/Product'
import Cart from './Pages/Cart'
import LoginSignup from './Pages/LoginSignup'
import Footer from './components/Footer/Footer'
import men_banner from './components/Assetes/banner_mens.png'
import women_banner from './components/Assetes/banner_women.png'
import kid_banner from './components/Assetes/banner_kids.png'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <BrowserRouter>
   <Navbar/>
   <Routes>
    <Route path='/' element={<Shop/>}/>
     <Route path='/Men' element={<ShopCategory banner={men_banner} category="men"/>}/>
      <Route path='/Women' element={<ShopCategory banner={women_banner} category="women"/>}/>
       <Route path='/Kids' element={<ShopCategory banner={kid_banner} category="kid"/>}/>
       <Route path="/product" element={<Product/>}/>
        <Route path="/product/:productId" element={<Product/>}/>
         <Route path="/cart"element={<Cart/>}/>
          <Route path="/login"element={<LoginSignup/>}/>
          {/* linking this routes to navbar */}
   </Routes>
   <Footer/>
   </BrowserRouter>
    </>
  )
}

export default App
