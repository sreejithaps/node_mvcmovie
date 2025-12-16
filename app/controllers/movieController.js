const {createMovie, getAllMovies, getMovieById, updateMovie,deleteMovie} = require('../helpers/movieHelper');

// Create a new movie

const addMovie = async (req, res) => {
  try {
    const { title, director, rating, releaseYear } = req.body;
    const image = req.file ? req.file.filename : null;
    const newMovie = await createMovie({ title, director, rating, image, releaseYear });
    res.status(201).json(newMovie);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
// Get all movies
const fetchAllMovies = async (req, res) => {
  try { 
    const movies = await getAllMovies();
    res.json(movies);
  } catch (err) {
    res.status(500).json({ error: err.message });
    }
};
// get movie by id
const fetchMovieById = async (req, res) => {
  try {
    const movie = await getMovieById(req.params.id);
    if (!movie) {
        return res.status(404).json({ error: 'Movie not found' });
    }
    res.json(movie);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
// update movie
const modifyMovie = async (req, res) => {
    try {
    const { title, director, rating, releaseYear } = req.body;
    const image = req.file ? req.file.filename : null;
    const updatedData = { title, director, rating, releaseYear };
    if (image) updatedData.image = image; 
        const updatedMovie = await updateMovie(req.params.id, updatedData);
        if (!updatedMovie) {
            return res.status(404).json({ error: 'Movie not found' });
        }
        res.json(updatedMovie);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
// delete movie
const removeMovie = async (req, res) => {
    try {
        const deletedMovie = await deleteMovie(req.params.id);
        if (!deletedMovie) {
            return res.status(404).json({ error: 'Movie not found' });
        }
        res.json({ message: 'Movie deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

module.exports = {
  addMovie,
  fetchAllMovies, fetchMovieById, modifyMovie, removeMovie  
};