const errorHandler = require("../utils/errorHandler")

const devError = (res,err) => {
    res.status(err.statuscode).json({
        success: err.statuscode,
        message: err.message,
        stackTrace: err.stack,
        error: err.message
    })
}

const prodError = (res,err) => {
    if(err.isOperational){
        res.status(err.statuscode).json({
            success: err.statuscode,
            message: err.message,
        })
    }
    else{
        res.status(500).json({
            status: 'error',
            messege: "Something Went Wrong"
        })
    }
}

const castErrorHandler = (err) =>{
    const msg = `Invalid Value ${err.value} for field ${err.path}!`
    return new errorHandler(msg,404);
}

const duplicateKeyErrorHandler =(err) =>{
    return new errorHandler(`${err.keyValue.name} is already present`,404);
}

const validationErrorHandler=(err) =>{
    Object.values(err.errors).map(val => val.message)
    const errorMessage = errors.join(' || ')
    return new errorHandler(`Inavlid Input Data : ${errorMessage}`,400);
}

const GlobalErrorHandler = (err,req,res,next)=>{
    err.message = err.message || "Internal Server Error"
    err.statuscode = err.statuscode || 500
    err.status = err.status || 'error'

    if(process.env.NODE_ENV == 'development'){
        devError(res,err);
    }
    else if(process.env.NODE_ENV == 'production'){
        // Handling Invalid Id error (non operational errors)
        let e = {...err}

        if(e.name == 'CastError') castErrorHandler(e);
        if(e.code === 11000) duplicateKeyErrorHandler(e);
        if(e.name == 'ValidationError') validationErrorHandler(e);

        prodError(res,err);
    }
     
}

module.exports = GlobalErrorHandler;