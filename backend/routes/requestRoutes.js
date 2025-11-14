import express from 'express';
import { createRequest, completeRequest } from '../controllers/requestController.js';
import { protect } from '../middleware/authMiddleware.js';
import { isAdmin } from '../middleware/adminMiddleware.js';

const router = express.Router();
router.post('/', protect, createRequest);
router.put('/:id/complete', protect, isAdmin, completeRequest);
export default router;
