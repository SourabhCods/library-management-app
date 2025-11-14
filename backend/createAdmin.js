import dotenv from 'dotenv';
dotenv.config();
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from './models/User.js';

const MONGO_URI = process.env.MONGO_URI;
const ADMIN_USERID = process.env.ADMIN_USERID || 'admin';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'Admin@123';
const ADMIN_NAME = process.env.ADMIN_NAME || 'Administrator';

async function run(){
  if(!MONGO_URI) {
    console.error('Set MONGO_URI in .env');
    process.exit(1);
  }
  await mongoose.connect(MONGO_URI);
  const exists = await User.findOne({ userId: ADMIN_USERID });
  if (exists) {
    console.log('Admin already exists:', ADMIN_USERID);
    process.exit(0);
  }
  const hash = await bcrypt.hash(ADMIN_PASSWORD, 10);
  const admin = await User.create({ name: ADMIN_NAME, userId: ADMIN_USERID, password: hash, role: 'admin' });
  console.log('Admin created:', admin.userId);
  process.exit(0);
}

run().catch(err=>{ console.error(err); process.exit(1); });
