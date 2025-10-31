import mongoose from 'mongoose';
import User from './models/User.js';
import bcrypt from 'bcryptjs';

const initializeDB = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect('mongodb://localhost:27017/laundrymate');
    console.log('Connected to MongoDB for initialization');

    // Check if we already have users
    const existingUsers = await User.countDocuments();
    if (existingUsers > 0) {
      console.log('Database already has users, skipping initialization');
      process.exit(0);
    }

    // Create a sample customer
    const hashedPassword = await bcrypt.hash('customer123', 10);
    await User.create({
      name: 'Test Customer',
      email: 'customer@test.com',
      password: hashedPassword,
      role: 'customer'
    });

    // Create a sample laundry owner
    const laundryPassword = await bcrypt.hash('laundry123', 10);
    await User.create({
      name: 'Test Laundry Owner',
      email: 'laundry@test.com',
      password: laundryPassword,
      role: 'laundry_person',
      shopName: 'Test Laundry Shop',
      phone: '1234567890',
      address: '123 Test Street',
      openingHours: '9 AM - 6 PM',
      description: 'Test laundry shop for development',
      imageUrl: 'https://example.com/placeholder.jpg'
    });

    console.log('Sample data created successfully');
    console.log('You can now log in with:');
    console.log('Customer - Email: customer@test.com, Password: customer123');
    console.log('Laundry - Email: laundry@test.com, Password: laundry123');

  } catch (error) {
    console.error('Error initializing database:', error);
  } finally {
    process.exit(0);
  }
};

initializeDB();