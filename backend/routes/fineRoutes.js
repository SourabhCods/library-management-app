import express from 'express';
import { payFine } from '../controllers/fineController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();
router.post('/pay', protect, payFine);
export default router;
