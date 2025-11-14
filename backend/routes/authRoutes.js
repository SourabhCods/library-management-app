import express from 'express';
import { login, createUser } from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';
import { isAdmin } from '../middleware/adminMiddleware.js';

const router = express.Router();
router.post('/login', login);
router.post('/create-user', protect, isAdmin, createUser);
export default router;
