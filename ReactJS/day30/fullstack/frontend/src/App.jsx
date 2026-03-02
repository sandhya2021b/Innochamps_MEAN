import React from 'react';
import { useRef } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './components/Home';
import AddProduct from './components/AddProduct';
import Products from './components/Products';
import Cart from './components/Cart';
import Checkout from './components/Checkout';  
import './App.css';

function App() {
  return (
   <Router>
      <header className='app-header'>
      <h1 className='app-title'>E-Commerce-app</h1>
      <nav className='app-nav'>
        <Link to="/">Home</Link>
        <Link to="/add-product">Add Product</Link>
        <Link to="/products">Products</Link>
        <Link to="/cart">Cart</Link>
        <Link to="/checkout">Checkout</Link>
      </nav>
    </header>

    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/add-product" element={<AddProduct />} />
      <Route path="/products" element={<Products />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/checkout" element={<Checkout />} />
    </Routes>
   </Router>
  );
}

export default App;
