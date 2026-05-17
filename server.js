const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const cookieParser = require('cookie-parser');
const jwt = require('jsonwebtoken');
const Product = require('./models/Product');
const authRoutes = require('./routes/auth');
require('dotenv').config();

const app = express();

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB Connected!'))
  .catch(err => console.log('❌ Error:', err));

function getUser(req) {
  try {
    const token = req.cookies.token;
    return jwt.verify(token, 'secret123');
  } catch {
    return null;
  }
}

app.use('/', authRoutes);

app.get('/', async (req, res) => {
  try {
    const user = getUser(req);
    const products = await Product.find();
    res.render('home', { products, user });
  } catch (err) {
    res.render('home', { products: [], user: null });
  }
});

app.get('/products', async (req, res) => {
  try {
    const user = getUser(req);
    const search = req.query.search || '';
    const page = parseInt(req.query.page) || 1;
    const limit = 4;
    const skip = (page - 1) * limit;
    const query = {
      $or: [
        { name: { $regex: search, $options: 'i' } },
        { category: { $regex: search, $options: 'i' } }
      ]
    };
    const total = await Product.countDocuments(query);
    const products = await Product.find(query).skip(skip).limit(limit);
    const totalPages = Math.ceil(total / limit);
    res.render('products', { products, search, page, totalPages, user });
  } catch (err) {
    res.render('products', { products: [], search: '', page: 1, totalPages: 1, user: null });
  }
});

app.get('/products/:id', async (req, res) => {
  try {
    const user = getUser(req);
    const product = await Product.findById(req.params.id);
    res.render('product-details', { product, user });
  } catch (err) {
    res.redirect('/products');
  }
});

app.get('/add-product', (req, res) => {
  const user = getUser(req);
  if (!user) return res.redirect('/login');
  res.render('add-product', { user });
});

app.post('/add-product', async (req, res) => {
  try {
    const user = getUser(req);
    if (!user) return res.redirect('/login');
    const { name, price, category, description, stock, image } = req.body;
    await Product.create({
      name, price, category, description,
      stock, image: image || 'https://via.placeholder.com/200'
    });
    res.redirect('/products');
  } catch (err) {
    res.redirect('/add-product');
  }
});

app.listen(process.env.PORT, () => {
  console.log(`Server running on http://localhost:${process.env.PORT}`);
});