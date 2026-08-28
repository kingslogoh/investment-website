const express = require('express');
const axios = require('axios');

const router = express.Router();

// Simulated market data (replace with real API)
const mockStockData = {
  'AAPL': { symbol: 'AAPL', name: 'Apple Inc.', price: 150.25, change: 2.5, changePercent: 1.69 },
  'GOOGL': { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 140.50, change: -1.2, changePercent: -0.85 },
  'MSFT': { symbol: 'MSFT', name: 'Microsoft Corporation', price: 380.75, change: 5.0, changePercent: 1.33 },
  'AMZN': { symbol: 'AMZN', name: 'Amazon.com Inc.', price: 175.30, change: -2.1, changePercent: -1.18 },
  'TSLA': { symbol: 'TSLA', name: 'Tesla Inc.', price: 242.84, change: 8.5, changePercent: 3.61 }
};

// Get stock data
router.get('/stock/:symbol', (req, res) => {
  try {
    const { symbol } = req.params;
    const upperSymbol = symbol.toUpperCase();
    
    if (mockStockData[upperSymbol]) {
      return res.json(mockStockData[upperSymbol]);
    }
    
    res.status(404).json({ error: 'Stock not found' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Search stocks
router.get('/search', (req, res) => {
  try {
    const { q } = req.query;
    
    if (!q) {
      return res.status(400).json({ error: 'Search query required' });
    }
    
    const results = Object.values(mockStockData).filter(stock =>
      stock.symbol.includes(q.toUpperCase()) || 
      stock.name.toLowerCase().includes(q.toLowerCase())
    );
    
    res.json(results);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
