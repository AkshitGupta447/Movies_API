const express = require("express");
const router = express.Router();

const userModel = require("../models/user.model")
const bcrypt = require("bcrypt")

const {body, validationResult} = require("express-validator")
const jwt = require("jsonwebtoken")


router.post('/register',
    body('username').trim().isLength({min:5}),
    body('password').trim().isLength({min:5}),

async (req,res)=>{
    const errors = validationResult(req);
    if(!errors.isEmpty()){
        return res.status(400).json({
            errors: errors.array(),
            message : "Bad Request verified by express validator"
        })
    }

    
    const {username, password} = req.body;

    const hashedpassword = await bcrypt.hash(password,10);

    // create in db and return created response
    console.log('Saving User:', { username, hashedpassword });
    const newUser = await userModel.create({
        username,
        password:hashedpassword
    })
    console.log('Saved User:', newUser);
    res.json(newUser);

})

router.post('/login',
    body('username').trim().isLength({min:5}),
    body('password').trim().isLength({min:5}),
    async(req,res)=>{
        const errors = validationResult(req)
        if(!errors.isEmpty()){
            console.log('Invalid Username or Password at Login by Express Validator')
            return res.status(400).json({
                messege: "Invalid Data",
                error: errors.array()
            })
        }

        const {username,password} = req.body;

        const olduser = await userModel.findOne({username:username});
        if(!olduser){
            console.log("Username Invalid at Login")
            return res.status(400).json({
                messege: "Invalid Username or Password"
            })
        }

        /*
        const isMatch = await bcrypt.compare(password,olduser.password)
        console.log('Is Password Match:', isMatch);
        if(!isMatch){
            console.log("Password Invalid at Login")
            return res.status(400).json({
                messege: "Invalid Username or Password"
            })
        }*/

        const token = jwt.sign({
            id: olduser._id,
            username:olduser.username
        }, process.env.JWT_SECRET)

        res.cookie("token",token,{
            httpOnly:true,
            secure: false
        });
        res.json({ message: 'Logged in', token });
})

module.exports = router;