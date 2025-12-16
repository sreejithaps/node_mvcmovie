const router = require('express').Router();
const { addMovie, fetchAllMovies,fetchMovieById,removeMovie,modifyMovie } = require('../controllers/movieController');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, '../uploads');
if (!fs.existsSync(uploadsDir)){
    fs.mkdirSync(uploadsDir);
}
// Multer setup for file uploads
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, uploadsDir);
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + '-' + file.originalname);
    }
});
const upload = multer({ storage: storage });
// Route to add a new movie
router.post('/', upload.single('image'), addMovie);
// Route to fetch all movies
router.get('/', fetchAllMovies);
//Route to fetch, update, delete movie by id
router.get('/:id', fetchMovieById);
router.put('/:id',upload.single("image"), modifyMovie);
router.delete('/:id', removeMovie);

module.exports = router;