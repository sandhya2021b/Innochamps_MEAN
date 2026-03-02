const Cart = require('../models/cart');
const Product = require('../models/products');

// Get cart items
exports.getCartItems = async (req, res) => {
    try {   
        const user = req.query.user || 'Guest';
        const cartItems = await Cart.find({ user }).populate('product');
        res.json(cartItems);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }           
};

// Add item to cart
exports.addToCart = async (req, res) => {
    try {
        const { productId, quantity, user } = req.body; 
        const product = await Product.findById(productId);

        //check if product exists
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }

        //check if item already in cart
        let cartItem = await Cart.findOne({ product: productId, user });
        if (cartItem) {
            cartItem.quantity += quantity || 1;
            await cartItem.save();
            return res.json(cartItem);
        }

        cartItem = await Cart.create({product: productId, quantity: quantity || 1, user});
        await cartItem.save();
        res.status(201).json(cartItem);    
    } catch (error) {
        res.status(400).json({ message: error.message });
    }   
};



// Update cart item
exports.updateCartItem = async (req, res) => {
    try {
        const { id } = req.params;
        const { quantity } = req.body;
        const updatedCartItem = await Cart.findByIdAndUpdate(
            id,
            { quantity },   
            { new: true }
        ).populate('product');
        if (!updatedCartItem) {
            return res.status(404).json({ message: 'Cart item not found' });
        }
        res.json(updatedCartItem);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Remove cart item
exports.removeCartItem = async (req, res) => {
    try {   
        const { id } = req.params;

        const deletedCartItem = await Cart.findByIdAndDelete(id);
        if (!deletedCartItem) {
            return res.status(404).json({ message: 'Cart item not found' });
        }
        res.json({ message: 'Cart item removed successfully' });
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }   
};