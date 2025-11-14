import mongoose from 'mongoose';

const membershipSchema = new mongoose.Schema({
  membershipId: { type: String, required: true, unique: true },
  firstName: String,
  lastName: String,
  contact: String,
  address: String,
  aadhar: String,
  startDate: Date,
  endDate: Date,
  status: { type: String, default: 'Active' },
  finePending: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Membership', membershipSchema);
