const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const Product = require('./models/Product');
require('dotenv').config();

const app = express();

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB Connected!'))
  .catch(err => console.log('❌ Error:', err));

// Home - show all products
app.get('/', async (req, res) => {
  const products = await Product.find();
  res.render('home', { products });
});

// Products - with search
app.get('/products', async (req, res) => {
  const search = req.query.search || '';
  const products = await Product.find({
    $or: [
      { name: { $regex: search, $options: 'i' } },
      { category: { $regex: search, $options: 'i' } }
    ]
  });
  res.render('products', { products, search });
});

// Single product
app.get('/products/:id', async (req, res) => {
  const product = await Product.findById(req.params.id);
  res.render('product-details', { product });
});

app.listen(process.env.PORT, () => {
  console.log(`Server running on http://localhost:${process.env.PORT}`);
});