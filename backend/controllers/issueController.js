import Issue from '../models/Issue.js';
import Book from '../models/Book.js';
import Movie from '../models/Movie.js';

export const checkAvailability = async (req, res) => {
  try {
    const { name, type } = req.body;
    const item = type === 'book' ? await Book.findOne({ name }) : await Movie.findOne({ name });
    if (!item) return res.json({ available: false });
    res.json({ available: item.status === 'Available' });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

export const issueItem = async (req, res) => {
  try {
    const { membershipId, serialNo, itemName, type } = req.body;
    const today = new Date();
    const returnDate = new Date(); returnDate.setDate(today.getDate() + 15);
    const issue = await Issue.create({ membershipId, serialNo, itemName, type, issueDate: today, returnDate, actualReturnDate: null, fineCalculated: 0 });
    if (type === 'book') await Book.findOneAndUpdate({ serialNo }, { status: 'Issued' });
    else await Movie.findOneAndUpdate({ serialNo }, { status: 'Issued' });
    res.status(201).json({ msg: 'Item issued', issue });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

export const returnItem = async (req, res) => {
  try {
    const { issueId } = req.body;
    const issue = await Issue.findById(issueId);
    if (!issue) return res.status(404).json({ msg: 'Issue not found' });
    const today = new Date();
    issue.actualReturnDate = today;
    let fine = 0;
    if (today > issue.returnDate) {
      const lateDays = Math.ceil((today - issue.returnDate) / (1000*60*60*24));
      fine = lateDays * 5;
    }
    issue.fineCalculated = fine;
    await issue.save();
    if (issue.type === 'book') await Book.findOneAndUpdate({ serialNo: issue.serialNo }, { status: 'Available' });
    else await Movie.findOneAndUpdate({ serialNo: issue.serialNo }, { status: 'Available' });
    res.json({ msg: 'Item returned', fine, issue });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
