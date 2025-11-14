import Movie from '../models/Movie.js';

export const getMovies = async (req, res) => {
  try {
    const data = await Movie.find().sort({ name:1 });
    res.json(data);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

export const addMovie = async (req, res) => {
  try {
    const movie = await Movie.create(req.body);
    res.status(201).json({ msg: 'Movie added', movie });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

export const updateMovie = async (req, res) => {
  try {
    const movie = await Movie.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ msg: 'Movie updated', movie });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
