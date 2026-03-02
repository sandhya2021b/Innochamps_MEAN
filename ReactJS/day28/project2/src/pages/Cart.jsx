import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Cart() {
    const { cartItems, removeFromCart } = useContext(CartContext);  
    return (
        <div>
            <h1>Your Cart</h1>  
            {cartItems.length === 0 ? (
                <p>Your cart is empty</p>
            ) : (   
                cartItems.map(item => (
                    <div key={item.id} className="cart-item">
                        <h4>{item.name}</h4>    
                        <p>Price: ${item.price}</p>
                        <button onClick={() => removeFromCart(item.id)}>Remove</button>
                    </div>  
                ))
            )}  
        </div>
    );
}

export default Cart;