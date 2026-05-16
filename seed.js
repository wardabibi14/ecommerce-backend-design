const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config();

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('Connected!'));

const products = [
  { name: 'Wireless Headphones', price: 49.99, category: 'Electronics', image: 'https://via.placeholder.com/200', description: 'High quality wireless headphones with noise cancellation.', stock: 20 },
  { name: 'Smart Watch', price: 129.99, category: 'Electronics', image: 'https://via.placeholder.com/200', description: 'Feature-rich smartwatch with health tracking.', stock: 15 },
  { name: 'Running Shoes', price: 79.99, category: 'Clothing', image: 'https://via.placeholder.com/200', description: 'Lightweight and comfortable running shoes.', stock: 30 },
  { name: 'Backpack', price: 39.99, category: 'Accessories', image: 'https://via.placeholder.com/200', description: 'Durable backpack with multiple compartments.', stock: 25 },
  { name: 'JavaScript Book', price: 29.99, category: 'Books', image: 'https://via.placeholder.com/200', description: 'Complete guide to modern JavaScript.', stock: 50 },
  { name: 'Laptop Stand', price: 24.99, category: 'Electronics', image: 'https://via.placeholder.com/200', description: 'Adjustable aluminum laptop stand.', stock: 40 }
];

Product.insertMany(products)
  .then(() => {
    console.log('✅ Products added to database!');
    mongoose.connection.close();
  });