const dotenv = require("dotenv");
dotenv.config();

const app = require('./app');

const mongoose = require("./config/db")
mongoose();

const PORT = process.env.PORT || 3000

const server = app.listen(PORT,()=>{
    console.log("Server Started");
});

 
process.on('unhandledRejection', (err)=>{
    console.log(err.name, err.message)
    console.log("Unhandled rejection occured! Shutting Down Server")

    // Exit grafully, gives time to server to close all connection and then only call back fn to close server
    server.close(()=>{
        process.exit(1)
    })
    
})

// put code on top, as it can solve only expeption afetr it 
process.on('uncaughtException', (err)=>{
    console.log(err.name, err.message)
    console.log("Uncaught Exception occured! Shutting Down Server")

    // synchronous no need of server
    process.exit(1)
    
})

//console.log(x)