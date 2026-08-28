const express = require('express');
const { authMiddleware } = require('../middleware/auth');
const { getDB } = require('../config/database');
const { ObjectId } = require('mongodb');

const router = express.Router();

// Get transactions
router.get('/', authMiddleware, async (req, res) => {
  try {
    const { portfolioId } = req.query;
    const db = getDB();
    
    let query = {};
    if (portfolioId) {
      query.portfolioId = new ObjectId(portfolioId);
    }
    
    const transactions = await db.collection('transactions')
      .find(query)
      .sort({ date: -1 })
      .toArray();
    
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add transaction
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { portfolioId, symbol, type, quantity, price, date } = req.body;
    
    if (!portfolioId || !symbol || !type || !quantity || !price) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    
    const db = getDB();
    const result = await db.collection('transactions').insertOne({
      portfolioId: new ObjectId(portfolioId),
      symbol: symbol.toUpperCase(),
      type,
      quantity: parseFloat(quantity),
      price: parseFloat(price),
      date: date ? new Date(date) : new Date(),
      totalValue: parseFloat(quantity) * parseFloat(price),
      createdAt: new Date()
    });
    
    res.status(201).json({
      message: 'Transaction added successfully',
      transaction: { id: result.insertedId }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update transaction
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const { symbol, type, quantity, price, date } = req.body;
    const db = getDB();
    
    const result = await db.collection('transactions').updateOne(
      { _id: new ObjectId(req.params.id) },
      { $set: {
        symbol: symbol?.toUpperCase(),
        type,
        quantity: parseFloat(quantity),
        price: parseFloat(price),
        date: date ? new Date(date) : undefined,
        totalValue: parseFloat(quantity) * parseFloat(price),
        updatedAt: new Date()
      }}
    );
    
    if (result.matchedCount === 0) {
      return res.status(404).json({ error: 'Transaction not found' });
    }
    
    res.json({ message: 'Transaction updated successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete transaction
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const db = getDB();
    
    const result = await db.collection('transactions').deleteOne({
      _id: new ObjectId(req.params.id)
    });
    
    if (result.deletedCount === 0) {
      return res.status(404).json({ error: 'Transaction not found' });
    }
    
    res.json({ message: 'Transaction deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
