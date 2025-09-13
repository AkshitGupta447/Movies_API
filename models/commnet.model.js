const mongoose = require('mongoose')

const commentSchema = new mongoose.Schema({
    user: String,
    movieId: String,
    comment: String
})

const commnetModel = mongoose.model('comment',commentSchema)
module.exports = commnetModel