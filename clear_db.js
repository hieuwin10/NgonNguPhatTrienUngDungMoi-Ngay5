import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/test_db';

const clearDB = async () => {
  try {
    const conn = await mongoose.connect(MONGO_URI);
    await conn.connection.db.dropDatabase();
    console.log('Database dropped.');
    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};
clearDB();
