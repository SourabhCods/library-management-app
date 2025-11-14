import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import bookRoutes from './routes/bookRoutes.js';
import movieRoutes from './routes/movieRoutes.js';
import membershipRoutes from './routes/membershipRoutes.js';
import issueRoutes from './routes/issueRoutes.js';
import fineRoutes from './routes/fineRoutes.js';
import requestRoutes from './routes/requestRoutes.js';

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => res.json({ ok: true, msg: 'Library backend running' }));

app.use('/api/auth', authRoutes);
app.use('/api/books', bookRoutes);
app.use('/api/movies', movieRoutes);
app.use('/api/membership', membershipRoutes);
app.use('/api/issue', issueRoutes);
app.use('/api/fine', fineRoutes);
app.use('/api/requests', requestRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
