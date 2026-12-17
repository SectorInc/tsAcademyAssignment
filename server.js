const express = require('express');
const app = express();
//Define Middleware 
app.use(express.json());

let products=[];
let nextId = 1;

//Create products 
app.post('/api/products', (req,res) =>{
     const {name,brand,price,description,color,size,storage,RAM,quantity,inStock,createdAt}=req.body;
    if (!name || !price){
        return res.status(400).json({message: 'name and price are required'});
    }
    const product={id: nextId++,name,brand,price,description,color,size,storage,RAM,quantity,inStock,createdAt};
    products.push(product)
    res.status(201).json(product)
});

//Read all products
app.get('/api/products', (req, res) => {
   res.json(products)
});

// Read one product
app.get('/api/products/:id', (req,res) => {
    const product = products.find(p => p.id === Number(req.params.id));
    if(!product) {
        return res.status(404).json({message:'Product not found'})
    };
    res.json(product);
});

//Update Product
app.put('/api/products/:id', (req,res) => {
    const product = products.find(p => p.id === Number(req.params.id));
    if(!product) {
        return res.status(404).json({message:'Product not found'})
    };
    const {name,brand,price,description,color,size,storage,RAM,quantity,inStock,createdAt}=req.body;
    if (name !== undefined) product.name=name;
    if (price !== undefined) product.price=price;
    if (brand !== undefined) product.brand=brand;
    
    
    res.json(product);
});

//Delete a product
app.delete('/api/products/:id', (req,res) => {
    const index = products.findIndex(p = p.id === Number(req.params.id));
    if (index === -1){
        return res.status(404).json({message: 'Product not found.'});
    }
    const deleted = products.splice(index,1);
    res.json({message: 'Product deleted', product: deleted[0]});
});

//Define Port for the server to listen on
const PORT = 3030;
app.listen(PORT, () => {
    console.log(`App is running on port ${PORT}`);
})

