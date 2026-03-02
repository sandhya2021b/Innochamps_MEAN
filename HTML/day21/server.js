import express from 'express';

const app = express();

app.use(express.json());

let products = [];

//GET method
app.get('/products', (req, res) => {
  res.json(products);
});

//GET Products with ID
app.get('/products/:id', (req, res) => {
    const productId = parseInt(req.params.id);  
    const product = products.find(p => p.id === productId);
    if (!product) {
        return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
});

//POST method
app.post('/products', (req, res) => {
    const newProduct = {
        id: products.length + 1,
        ...req.body  
    };
    products.push(newProduct);
    res.json(newProduct);
});

//PUT method
app.put('/products/:id', (req, res) => {
    const productId = parseInt(req.params.id);  
    const product = products.find(p => p.id === productId);
    if (!product) {
        return res.status(404).json({ message: 'Product not found' });
    }
    product.name = req.body.name || product.name;
    product.price = req.body.price || product.price;
    res.json({message: 'Product updated successfully', product });
});

//DELETE method
app.delete('/products/:id', (req, res) => {
  const productId = parseInt(req.params.id);
    products = products.filter(product => product.id !== productId);
    res.json({message: 'Product deleted successfully' });
});

app.listen(3001, () => {
    console.log(`Server is running on port 3000`);
});