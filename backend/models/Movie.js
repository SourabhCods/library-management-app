import mongoose from 'mongoose';

const movieSchema = new mongoose.Schema({
  serialNo: { type: String, index: true },
  name: { type: String, required: true },
  author: String,
  category: String,
  status: { type: String, default: 'Available' },
  cost: Number,
  procurementDate: Date,
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Movie', movieSchema);
