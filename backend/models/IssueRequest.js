import mongoose from 'mongoose';

const issueRequestSchema = new mongoose.Schema({
  membershipId: String,
  itemName: String,
  type: { type: String, enum: ['book','movie'] },
  requestedDate: Date,
  fulfilledDate: Date,
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('IssueRequest', issueRequestSchema);
