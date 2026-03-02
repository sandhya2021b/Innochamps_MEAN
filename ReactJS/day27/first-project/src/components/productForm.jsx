import { useState } from "react";

function ProductForm({ onAddProduct, inputRef }) {
    const [name, setName] = useState('');
    const [price, setPrice] = useState(0);

    const handleSubmit = (event) => {
        event.preventDefault();
        
        if(!name || price <= 0) {
            alert("Please enter valid product details.");
            return;
        }
        
        onAddProduct({ id: Date.now(), title: name, price: price });
        setName('');
        setPrice(0);
    }   

    return (
        <div>
            <h2>Add New Product</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Product Name:</label>
                    <input type="text"
                    ref={inputRef}
                    placeholder="Product Name"
                     name="title" value={name} onChange={(e) => setName(e.target.value)} />
                </div>
                <div>
                    <label>Price:</label>   
                    <input type="number" 
                    placeholder="Price"
                    name="price" value={price} onChange={(e) => setPrice(Number(e.target.value))} />
                </div>
                <button type="submit">Add Product</button>
            </form>
        </div>
    );
}

export default ProductForm;