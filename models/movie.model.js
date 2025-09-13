const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
    admin: String,
    moviename:{
        type: String,
        required: true,
        unique: true
    },
    description: {
        type: String,
        required: true
    },
    rating: {
        type: Number,
        required: true,
        min: [0,"Rating should be above 0"],
        max: [10,"Rating should be below 10"]
    },
    releaseDate: {
        type: Date,
        required: true
    },
    genre: {
        type: String
    }
})

const movieModel = mongoose.model('movie',movieSchema)
module.exports = movieModel;