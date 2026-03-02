import {useParams} from 'react-router-dom';
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import products from '../data/product';

function ProductDetails() { 
    const {id} = useParams();
    const { addToCart } = useContext(CartContext);

    const product = products.find(p => p.id === Number(id));

    if (!product) {
        return <div>Product not found</div>;
    }
    return (
        <div>
            <h1>{product.name}</h1>
            <p>Price: ${product.price}</p>
            <button onClick={() => addToCart(product)}>Add to Cart</button>
        </div>
    );
}

export default ProductDetails;