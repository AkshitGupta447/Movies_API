const express = require("express")
const router = express.Router();

const auth = require("../middlewares/auth")
const {body, validationResult} = require("express-validator");

const movieModel = require("../models/movie.model")

const asyncHandler = require('../utils/asyncHandler');
const errorHandler = require("../utils/errorHandler");
const { route } = require("./user.routes");
const commentModel = require("../models/commnet.model")

router.get('/', auth ,async (req,res)=>{
    console.log("User Id taken with the help of auth middleware : ",req.user.id)
    
    const usermovies = await movieModel.find({admin:req.user.id});

    res.json(usermovies);
})

router.post('/', auth , asyncHandler(
    async (req,res,next)=>{
        // creating a movie
        
            const {moviename, description, rating , releaseDate} = req.body;
    
            const preExist = await movieModel.findOne({moviename:moviename,admin: req.user.id})
            if(preExist){
                return next("Movie Already Exist",404);
            }
    
            const newmovie = await movieModel.create({
                admin: req.user.id,
                moviename: moviename,
                description: description,
                rating: rating,
                releaseDate:releaseDate
            })
    
            res.json(newmovie);
    }
))

// Route with id
router.get('/:id', auth, asyncHandler(async (req, res,next) => {
    // no need for try catch now
        const movieId = req.params.id;  // Extract id from URL

        const movie = await movieModel.findById(movieId);

        if (!movie) {
            //return res.status(404).json({ message: "Movie not found" });
            // Not Found Error
            return next(new errorHandler("Movie not Found",404));
        }

        res.json(movie);
    
}) 
);


// Put, Patch and Delete
router.patch('/:id',auth, async (req,res)=>{
    const id = req.params.id;
    const update = req.body

    try{
        const result = await movieModel.findByIdAndUpdate(id,{$set: update},{
            new: true,
            runValidators: true
        })
    
        if(!result){
            //return res.status(404).json({message:"Movie Not Found"})
            return next(new errorHandler("Movie not found",404));
        }
        res.json({ message: "Movie partially updated", movie: result });
    }
    catch(err){
        res.status(400).json({ message: err.message });
    } 
})

router.delete('/:id',async (req,res)=>{
    const id = req.params.id;
    try{
        const deleted = await movieModel.findOneAndDelete({_id:id});
        console.log("Movie Deleted : ",deleted)
        return res.status(200).json({message:"Movie Deleted"})
    }
    catch(err){
        return res.status(400).json({message:err.message})
    }
})

router.put('/:id',auth,auth, async (req,res)=>{
    const id = req.params.id;
    const fullupdate = req.body

    try{
        const update = await movieModel.findByIdAndUpdate(id,fullupdate,{
            new: true,         // Return the updated document
            runValidators: true,  // Ensure schema validations run
            overwrite: true       // Overwrite entire document
        })

        return res.status(200).json(update)
    }catch(err){
        return res.status(400).json({message:err.message})
    }
})

// Comment
router.post('/:id/comment',auth, async(req,res)=>{

    const comment = req.body.comment;
    if(!comment){
        return next(new errorHandler("Invalid Commnent",404));
    }

    const movieid = req.params.id;
    const verifyMovie = await movieModel.findById(movieid)
    if(!verifyMovie){
        return next(new errorHandler("Invalid Movie",404));
    }

    const commnetadded = await commentModel.create({
        user: req.user._id,
        movieId: movieid,
        comment: comment,
    })
    if(!commnetadded){
        return next(new errorHandler("Invalid Commnet Data",402));
    }

    res.json(commnetadded);
})

module.exports = router;