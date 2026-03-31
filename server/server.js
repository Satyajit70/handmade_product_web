const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const cartRoutes = require('./routes/cartRoutes');
// import path from 'path';
const path = require('path');

dotenv.config();
const app = express();

app.use(cors({ origin: 'http://localhost:3000' }));
app.use(express.json());

connectDB();

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);

// app.use('/api/auth/login', authRoutes);


// Make the uploads folder publicly accessible
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

// Test routes
app.get('/', (req, res) => {
  res.send('Handmade Luxe API is running');
});

// app.post('/api/test', (req, res) => {
//   console.log('Received data:', req.body);
//   res.status(201).json({ message: 'test created successfully', data: req.body });
// });

// app.put('/api/test/:id', (req, res) => {
//   const { id } = req.params;
//   console.log(`Updating test with ID: ${id}`);
//   console.log('Received update data:', req.body);
//   res.json({ message: `test with ID ${id} updated successfully`, data: req.body });
// });

// app.delete('/api/test/:id', (req, res) => {
//   const { id } = req.params;
//   console.log(`Deleting test with ID: ${id}`);
//   res.json({ message: `test with ID ${id} deleted successfully` });
// });
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));