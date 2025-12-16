const moviedb = require('../models/Movie');

exports.createMovie = async (movieData) => {
    try {
        const movie = new moviedb(movieData);
        return await movie.save();
    } catch (err) {
        console.log(err);
        throw new Error('Error creating movie: ' + err.message);
    }
};
exports.getAllMovies = async () => {
    try {
        return await moviedb.find();
    } catch (err) {
        throw new Error('Error fetching movies: ' + err.message);
    }
};
exports.getMovieById = async (id) => {
    try {
        return await moviedb.findById(id);
    } catch (err) {
        throw new Error('Error fetching movie: ' + err.message);
    }
};
exports.updateMovie = async (id, updateData) => {
    try {
        return await moviedb.findByIdAndUpdate(id, updateData, { new: true });
    } catch (err) {
        throw new Error('Error updating movie: ' + err.message);
    }
};
exports.deleteMovie = async (id) => {
    try {
        return await moviedb.findByIdAndDelete(id);
    } catch (err) {
        throw new Error('Error deleting movie: ' + err.message);
    }
};
