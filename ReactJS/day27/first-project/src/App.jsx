import logo from './logo.svg';
import './App.css';
import React from 'react';
import ProductForm from './components/productForm';
import ProductList from './components/productList'; 
import { useEffect } from 'react';
import { useState } from 'react';


function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
 
  useEffect(() => {
    fetchProducts();
  }, []);

  function fetchProducts() {
    setLoading(true);
    setError(null);

    fetch('https://fakestoreapi.com/products')
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(error => {
        setError(error);
        setLoading(false);
      });
  }

  return (
    <div className="App">
     <h1>Product Inventory Dashboard</h1>
     <ProductForm />
     <ProductList products={products} />
    </div>
  );
}

export default App;
