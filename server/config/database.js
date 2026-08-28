const { MongoClient } = require('mongodb');

let client;
let db;

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/investment-db';
    
    client = new MongoClient(mongoURI);
    await client.connect();
    
    db = client.db('investment-db');
    
    // Create indexes
    await createIndexes();
    
    console.log('✅ Connected to MongoDB');
    return db;
  } catch (error) {
    console.error('❌ MongoDB connection error:', error);
    process.exit(1);
  }
};

const createIndexes = async () => {
  try {
    await db.collection('users').createIndex({ email: 1 }, { unique: true });
    await db.collection('portfolios').createIndex({ userId: 1 });
    await db.collection('transactions').createIndex({ portfolioId: 1 });
  } catch (error) {
    console.error('Index creation error:', error);
  }
};

const getDB = () => {
  if (!db) {
    throw new Error('Database not initialized');
  }
  return db;
};

const closeDB = async () => {
  if (client) {
    await client.close();
    console.log('MongoDB connection closed');
  }
};

module.exports = connectDB;
module.exports.getDB = getDB;
module.exports.closeDB = closeDB;
