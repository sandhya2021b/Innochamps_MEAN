import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";

function Cart() {
    const [cartItems, setCartItems] = useState([]);
    const navigate = useNavigate();

    // Fetch cart items from backend
    const fetchCartItems = useCallback(async () => {
        try {
            const res = await fetch("http://localhost:5000/api/cart/get");
            const data = await res.json();
            setCartItems(data);
        }
        catch (err) {
            console.error("Error fetching cart items", err);
        }
    }, []);

    useEffect(() => {
        fetchCartItems();
    }, [fetchCartItems]);

    const handleQuantityChange = async (item, newQuantity) => {
        try {
            const res = await fetch("http://localhost:5000/api/cart/update", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ productId: item.product._id, quantity: newQuantity })
            });
            if (res.ok) {
                fetchCartItems();
            }
        } catch (err) {
            console.error("Error updating cart item", err);
        }
    };

    const handleRemoveItem = async (item) => {
        try {
            const res = await fetch("http://localhost:5000/api/cart/delete", {
                method: "DELETE",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ productId: item.product._id })
            });
            if (res.ok) {
                fetchCartItems();
            }
        } catch (err) {
            console.error("Error removing cart item", err);
        }
    };

    const totalPrice = cartItems.reduce(
        (total, item) => total + ((item.product?.price || 0) * (item.quantity || 0)),
        0
    );

     return (
        <div className="Cart-container">
            <h2>Your Cart</h2>
            {cartItems.length === 0 ? (
                <p>Your cart is empty</p>
            ) : (
                <ul className="cart-list">
                    {cartItems.map((item) => (
                        <li key={item.id} className="cart-item">
                            <div className="item-info">
                                <strong>{item.product.name}</strong>
                                <p>Rs: ${item.product.price}</p>
                                <p>{item.product.description}</p>
                                <p>{item.product.category}</p>
                            </div>
                            <div className="item-actions">
                                <input
                                    type="number" value={item.quantity}
                                    min="1" onChange={(e) => handleQuantityChange(item, parseInt(e.target.value))}
                                />
                                <button onClick={() => handleRemoveItem(item)}>Remove</button>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
            {cartItems.length > 0 && (
                <div className="cart-total">
                    <strong>Total Price: Rs: ${totalPrice}</strong>
                </div>
            )}
        </div>
    );
}   

export default Cart;