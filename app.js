const express = require('express');


const app = express();
console.log("Express Defined and Configured")

app.use(express.json());
app.use(express.urlencoded({extended:true}))

const cookieParser = require("cookie-parser");
app.use(cookieParser())

const morgan = require('morgan');
app.use(morgan("dev"))


const userroute = require("./routes/user.routes");
app.use('/api/v0/users',userroute);

const movieroute = require("./routes/movies.routes");
app.use('/api/v0/movies',movieroute);

// 404 Handler for all other route
app.use((req,res,next)=>{
    /*const err = new Error(`Route not found at ${req.url}`)
    err.status = 'fail'
    err.statuscode = 404
    next(err)*/

    next(new errorHandler(`Route not found at ${req.url}`,404));
})

const GlobalErrorHandler = require('./middlewares/error.middleware')
app.use(GlobalErrorHandler)
const errorHandler = require("./utils/errorHandler")


module.exports = app;