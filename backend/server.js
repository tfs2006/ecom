const express = require('express');
const cors = require('cors');
require('dotenv').config();
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Mock product database
const mockProducts = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 129.99,
    description: "Noise-cancelling over-ear headphones with 30hr battery",
    imageUrl: "https://via.placeholder.com/300x200?text=Headphones",
    isLive: false,
    domain: "example.com"
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 249.99,
    description: "Fitness tracker with heart rate monitor",
    imageUrl: "https://via.placeholder.com/300x200?text=Smart+Watch",
    isLive: true,
    domain: "example.com"
  },
  {
    id: 3,
    name: "Bluetooth Speaker",
    price: 79.99,
    description: "Portable waterproof speaker with 12hr battery",
    imageUrl: "https://via.placeholder.com/300x200?text=Speaker",
    isLive: false,
    domain: "example.com"
  },
  {
    id: 4,
    name: "Gaming Mouse",
    price: 59.99,
    description: "RGB gaming mouse with programmable buttons",
    imageUrl: "https://via.placeholder.com/300x200?text=Gaming+Mouse",
    isLive: false,
    domain: "store.example.com"
  }
];

// API endpoint
app.get('/api/products', (req, res) => {
  const domain = req.query.domain;
  
  if (!domain) {
    return res.status(400).json({ error: 'Domain parameter is required' });
  }

  // Filter products by domain
  const products = mockProducts.filter(product => 
    product.domain === domain || product.domain === domain.replace('www.', '')
  );

  res.json({
    success: true,
    domain: domain,
    products: products
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});