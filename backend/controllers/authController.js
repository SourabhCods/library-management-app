import User from '../models/User.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'change_this_secret';

export const login = async (req, res) => {
  try {
    const { userId, password } = req.body;
    if (!userId || !password) return res.status(400).json({ msg: 'Missing fields' });
    const user = await User.findOne({ userId });
    if (!user) return res.status(400).json({ msg: 'Invalid credentials' });
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ msg: 'Invalid credentials' });
    const token = jwt.sign({ id: user._id, userId: user.userId, role: user.role, name: user.name }, JWT_SECRET, { expiresIn: '8h' });
    res.json({ token, user: { id: user._id, userId: user.userId, role: user.role, name: user.name } });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

export const createUser = async (req, res) => {
  try {
    const { name, userId, password, role } = req.body;
    if (!name || !userId || !password) return res.status(400).json({ msg: 'Missing fields' });
    const exists = await User.findOne({ userId });
    if (exists) return res.status(400).json({ msg: 'User already exists' });
    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ name, userId, password: hashed, role: role || 'user' });
    res.status(201).json({ msg: 'User created', user: { id: user._id, name: user.name, userId: user.userId, role: user.role } });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
