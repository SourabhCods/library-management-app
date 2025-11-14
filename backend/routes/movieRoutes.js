import express from 'express';
import { getMovies, addMovie, updateMovie } from '../controllers/movieController.js';
import { protect } from '../middleware/authMiddleware.js';
import { isAdmin } from '../middleware/adminMiddleware.js';

const router = express.Router();
router.get('/', protect, getMovies);
router.post('/', protect, isAdmin, addMovie);
router.put('/:id', protect, isAdmin, updateMovie);
export default router;
