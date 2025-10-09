const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

dotenv.config();

connectDB();

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.send('API is running...');
});

app.use('/api/products', require('./api/routes/productRoutes'));
app.use('/api/categories', require('./api/routes/categoryRoutes'));
app.use('/api/cart', require('./api/routes/cartRoutes'));
app.use('/api/orders', require('./api/routes/orderRoutes'));

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, console.log(`Server running on port ${PORT}`));

module.exports = app;
