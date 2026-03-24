const express = require('express');
const cors = require('cors');
const { errorHandler } = require('./middleware/error.middleware');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/products', require('./routes/product.routes'));
app.use('/api/categories', require('./routes/category.routes'));
app.use('/api/auth', require('./routes/auth.routes'));

// Basic route
app.get('/', (req, res) => {
  res.send('Ecommerce API is running...');
});

// Error Handler Middleware
app.use(errorHandler);

module.exports = app;
