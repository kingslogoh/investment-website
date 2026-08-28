const express = require('express');
const { authMiddleware } = require('../middleware/auth');
const { getDB } = require('../config/database');
const { ObjectId } = require('mongodb');

const router = express.Router();

// Get all portfolios for user
router.get('/', authMiddleware, async (req, res) => {
  try {
    const db = getDB();
    const portfolios = await db.collection('portfolios')
      .find({ userId: new ObjectId(req.userId) })
      .toArray();
    
    res.json(portfolios);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create portfolio
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { name, description, targetAllocation } = req.body;
    
    if (!name) {
      return res.status(400).json({ error: 'Portfolio name is required' });
    }
    
    const db = getDB();
    const result = await db.collection('portfolios').insertOne({
      userId: new ObjectId(req.userId),
      name,
      description: description || '',
      targetAllocation: targetAllocation || {},
      totalValue: 0,
      createdAt: new Date(),
      updatedAt: new Date()
    });
    
    res.status(201).json({
      message: 'Portfolio created successfully',
      portfolio: { id: result.insertedId, name, description }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update portfolio
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const { name, description, targetAllocation } = req.body;
    const db = getDB();
    
    const result = await db.collection('portfolios').updateOne(
      { _id: new ObjectId(req.params.id), userId: new ObjectId(req.userId) },
      { $set: { name, description, targetAllocation, updatedAt: new Date() } }
    );
    
    if (result.matchedCount === 0) {
      return res.status(404).json({ error: 'Portfolio not found' });
    }
    
    res.json({ message: 'Portfolio updated successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete portfolio
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const db = getDB();
    
    const result = await db.collection('portfolios').deleteOne({
      _id: new ObjectId(req.params.id),
      userId: new ObjectId(req.userId)
    });
    
    if (result.deletedCount === 0) {
      return res.status(404).json({ error: 'Portfolio not found' });
    }
    
    // Delete associated transactions
    await db.collection('transactions').deleteMany({
      portfolioId: new ObjectId(req.params.id)
    });
    
    res.json({ message: 'Portfolio deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
