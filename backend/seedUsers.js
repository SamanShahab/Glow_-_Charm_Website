import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import bcrypt from 'bcryptjs';

dotenv.config();

const demoUsers = [
  {
    name: 'John User',
    email: 'user@test.com',
    password: 'password123',
    role: 'user',
  },
  {
    name: 'Saman Khan',
    email: 'samankhan@gmail.com',
    password: 'Saaino@22#&',
    role: 'admin',
  },
  {
    name: 'Priya Sharma',
    email: 'priya@glowandcharm.com',
    password: 'priya123',
    role: 'user',
  },
];

const seedUsers = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected!');

    // Clear existing users
    await User.deleteMany({});
    console.log('Cleared existing users');

    // Hash passwords for demo users
    const hashedUsers = demoUsers.map(user => ({
      ...user,
      password: bcrypt.hashSync(user.password, 10),
    }));

    // Insert demo users
    const insertedUsers = await User.insertMany(hashedUsers);
    console.log(`${insertedUsers.length} demo users created successfully!`);

    console.log('\nDemo Users:');
    insertedUsers.forEach(user => {
      console.log(`- ${user.name} (${user.role}): ${user.email}`);
    });

    process.exit(0);
  } catch (error) {
    console.error('Error seeding users:', error);
    process.exit(1);
  }
};

seedUsers();
