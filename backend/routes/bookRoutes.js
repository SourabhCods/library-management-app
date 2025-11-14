import express from 'express';
import { getBooks, addBook, updateBook } from '../controllers/bookController.js';
import { protect } from '../middleware/authMiddleware.js';
import { isAdmin } from '../middleware/adminMiddleware.js';

const router = express.Router();
router.get('/', protect, getBooks);
router.post('/', protect, isAdmin, addBook);
router.put('/:id', protect, isAdmin, updateBook);
export default router;
