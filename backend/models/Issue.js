import mongoose from 'mongoose';

const issueSchema = new mongoose.Schema({
  membershipId: String,
  serialNo: String,
  itemName: String,
  type: { type: String, enum: ['book','movie'] },
  issueDate: Date,
  returnDate: Date,
  actualReturnDate: Date,
  fineCalculated: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Issue', issueSchema);
