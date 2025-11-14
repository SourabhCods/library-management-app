import express from 'express';
import { checkAvailability, issueItem, returnItem } from '../controllers/issueController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();
router.post('/available', protect, checkAvailability);
router.post('/issue', protect, issueItem);
router.post('/return', protect, returnItem);
router.get('/', protect, async (req, res) => { // list issues
  const Issue = (await import('../models/Issue.js')).default;
  const issues = await Issue.find().sort({ issueDate: -1 });
  res.json(issues);
});
export default router;
