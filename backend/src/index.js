const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
dotenv.config();

const app = express();
const port = process.env.PORT || 8000;

app.use(cors());

app.use(express.json());

const productsRouter = require('./routes/products');
const ordersRouter = require('./routes/orders');

app.use('/products', productsRouter);
app.use('/orders', ordersRouter);

app.get('/', (req, res) => res.json({ message: 'Ecom backend is running' }));

// basic error handling middleware
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: err.message || 'Server error' });
});

app.listen(port, () => console.log(`Server listening on port ${port}`));
