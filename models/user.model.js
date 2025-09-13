const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    username:{
        type: String,
        trim: true,
        lowercase: true,
        unique: ["true","Username already exists in db"],
        minLength: [5,"Username must be of 5 characters"]
    },
    password:{
        type: String,
        trim: true,
        lowercase: true,
        unique: ["true","Password already exists in db"],
        minLength: [5,"Password must be of 5 characters"]
    }
})

const userModel = mongoose.model('user',userSchema);
module.exports = userModel;