const mongoose = require('mongoose');
const { use } = require('react');

const cartSchema = new mongoose.Schema({
    product:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product',
        required: true,
    },
    quantity:{
        type: Number,
        required: true,
        default: 1,
    },
    user:{
        type: String,
        default: 'Guest',
    },
},{ timestamps: true});     

const Cart = mongoose.model('Cart', cartSchema);