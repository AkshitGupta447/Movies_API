const mongoose = require("mongoose");

const connectDB = async () => {

    
        const dbconnection = await mongoose.connect(process.env.MONGO_URL, {
         
        }).then((conn)=>{
            console.log("Database Connected")
        })
        

    /*
    catch(err){
        console.log("Database connection failed")
        console.error(`Error : ${err.message}`)
        process.exit(1);
    }*/
}

module.exports = connectDB