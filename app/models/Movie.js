const mongoose = require('mongoose');
const DB_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/moviedb';
// Connect to MongoDB
mongoose.connect(DB_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

// Define a simple Movie schema
  const movieSchema = new mongoose.Schema({
    title: String,
    director: String,
    rating: Number,
    image: String,
    releaseYear: Number,
    });
// Create Movie model
const Movie = mongoose.model('Movie', movieSchema);
module.exports = Movie;