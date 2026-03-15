import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Role from './models/Role.js';
import User from './models/User.js';
import bcrypt from 'bcrypt';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/test_db';

const seedDB = async () => {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB connected successfully.');

    // Check if Roles exist
    const roleCount = await Role.countDocuments();
    if (roleCount === 0) {
      console.log('No roles found in the database. Initializing default roles...');
      const adminRole = await Role.create({ name: 'Admin', description: 'Administrator with full privileges' });
      const userRole = await Role.create({ name: 'User', description: 'Standard user' });
      console.log('Default roles inserted:', [adminRole.name, userRole.name]);

      // Check if Users exist
      const userCount = await User.countDocuments();
      if (userCount === 0) {
        console.log('No users found in the database. Initializing default users...');
        const saltRounds = 10;
        await User.create([
          {
            username: 'admin',
            // Raw password: admin_password123
            password: await bcrypt.hash('admin_password123', saltRounds),
            email: 'admin@example.com',
            fullName: 'System Administrator',
            status: true,
            role: adminRole._id,
          },
          {
            username: 'testuser',
            // Raw password: testuser_password123
            password: await bcrypt.hash('testuser_password123', saltRounds),
            email: 'user@example.com',
            fullName: 'Test User',
            status: true,
            role: userRole._id,
          }
        ]);
        console.log('Default users inserted.');
      }
    } else {
      console.log('Database already contains data (Roles/Users exist). No need to initialize.');
    }

  } catch (error) {
    console.error('Error seeding data:', error.message);
  } finally {
    // Close the connection
    mongoose.connection.close();
    console.log('MongoDB connection closed.');
  }
};

seedDB();
