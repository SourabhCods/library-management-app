import Book from '../models/Book.js';

export const getBooks = async (req, res) => {
  try {
    const data = await Book.find().sort({ name:1 });
    res.json(data);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

export const addBook = async (req, res) => {
  try {
    const book = await Book.create(req.body);
    res.status(201).json({ msg: 'Book added', book });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

export const updateBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ msg: 'Book updated', book });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
