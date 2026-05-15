const express = require('express');
const path = require('path');
const app = express();

// Serve static files (CSS, JS, images)
app.use(express.static(path.join(__dirname, 'public')));

// Set EJS as the view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Routes
app.get('/', (req, res) => {
  res.render('home');
});

app.get('/products', (req, res) => {
  res.render('products');
});

app.get('/products/:id', (req, res) => {
  res.render('product-details');
});

// Start server
app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});