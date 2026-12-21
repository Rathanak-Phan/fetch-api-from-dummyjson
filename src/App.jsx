import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import Header from './components/Header'
import Home from './page/Home'
import ProductDetails from './page/ProductDetails'
import Cart from './page/Cart'
import { useState } from 'react'

function App() {
  const [cart, setCart] = useState([]);

  function AddToCart(product) {
    setCart(preCart => {
      return [...preCart, {...product, qty: 1}];
    })
  }

  console.log('=> ', cart);

  return (
    <BrowserRouter>
      <Header cart={cart}/>
      <Routes>
        <Route path='/' element={<Home AddToCart={AddToCart}/>}/>
        <Route path='/product/:id' element={<ProductDetails />} />
        <Route path='/cart' element={<Cart />} />
      </Routes>


    </BrowserRouter>
  )
}

export default App
