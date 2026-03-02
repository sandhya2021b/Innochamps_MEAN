const express = require('express');
const cors = require('cors');
require('dotenv').config();

const connectDB = require('./config/db');
const productRoutes = require('./routes/productRoutes');
const cartRoutes = require('./routes/cartRoutes');

const app = express();

//Middleware
app.use(cors());
app.use(express.json());

//Connect to Database
connectDB();

//Routes
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);


//http:ecom.com/api/products
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});


