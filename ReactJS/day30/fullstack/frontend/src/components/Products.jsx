import { useEffect, useState } from "react";

function Products(){

const [products, setProducts] = useState([]);
const [search, setSearch] = useState("");
const [selectedCategory, setSelectedCategory] = useState("");
const [sort, setSort] = useState("");

// Fetch products from backend
const fetchProducts = async()=> {
    try{
        const res = await fetch("http://localhost:5000/api/products/get");
        const data = await res.json();
        setProducts(data);
    }catch(err){
        console.error("Error fetching Products", err)
    }
}

useEffect(() => {
    fetchProducts();
},[])

// Add to cart via backend
const addToCart = async (product) => {
    try{
        const res = await fetch("http://localhost:5000/api/cart/post",{
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body:JSON.stringify({productId: product._id, quantity: 1})
        });
        if(!res.ok) throw new Error("Failed to add product")
            alert(`${product.name} added to cart`)
    }catch(err){
        console.error(err);
        alert("Error adding to cart")
    }
}

// Get unique ccategories
const categories = [...new Set(products.map((p)=> p.category))]

// Filter, search and sort
let displayedProducts = products.filter((p)=> search ?
 p.name.toLowerCase().includes(search.toLowerCase()) : true)
 .filter((p) => selectedCategory ? p.category === selectedCategory : true )


 if(sort === "ascending") displayedProducts.sort((a,b) => a.price - b.price);
 else if(sort === "descending") displayedProducts.sort((a,b) => b.price - a.price);


    return(
        <div className="products-container">
            <h2>Products</h2>
         <div className="products-layout">
            {/* Sidebar */}
            <div className="sidebar">
                <h3>Categories</h3>
                <ul className="category-List">
                    <li className= {!selectedCategory ? "active": ""}
                    onClick={() => setSelectedCategory("")}>
                        All
                    </li>
                    {categories.map((cat, idx) => (
                        <li key={idx} className={selectedCategory === cat ? "active": ""}
                        onClick={() => setSelectedCategory(cat)}>
                            {cat}
                        </li>
                    ))}
                </ul>
            </div>

            {/* Main Content */}

            <div className="products-main">
                <div className="filters">
                    <input type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="search by product name" 
                    className="input-field"/>

                    <select onChange={(e) => setSort(e.target.value)} 
                        value={sort}
                        className="input-field">
                        <option value="">Sort by Price</option>
                        <option value="ascending"> Low to High</option>
                        <option value="descending">High to Low</option>
                    </select>
                </div>

                <ul className="product-list">
                    {displayedProducts.map((p)=> (
                        <li key={p._id} className="product-card">
                            <div>
                                <strong>{p.name}</strong>
                                <p>Rs. {p.price}</p>
                                <p>Category: {p.category}</p>
                            </div>

                            <button className="btn-add" onClick={() => addToCart(p)}>Add To Cart</button>
                        </li>
                    ))}

                </ul>
            </div>
         </div>
        </div>
    )
}

export default Products;