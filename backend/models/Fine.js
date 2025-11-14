import mongoose from 'mongoose';

const fineSchema = new mongoose.Schema({
  serialNo: String,
  membershipId: String,
  fineAmount: Number,
  finePaid: { type: Boolean, default: false },
  paidAt: Date,
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Fine', fineSchema);
