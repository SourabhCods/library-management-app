import express from 'express';
import { getMemberships, addMembership, updateMembership } from '../controllers/membershipController.js';
import { protect } from '../middleware/authMiddleware.js';
import { isAdmin } from '../middleware/adminMiddleware.js';

const router = express.Router();
router.get('/', protect, getMemberships);
router.post('/', protect, isAdmin, addMembership);
router.put('/:id', protect, isAdmin, updateMembership);
export default router;
