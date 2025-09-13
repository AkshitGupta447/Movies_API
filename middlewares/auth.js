const jwt = require('jsonwebtoken')

const auth = (req,res,next) =>{

    const token = req.cookies.token;

    if(!token){
        console.log("Token not found at Auth")
        return res.status(401).json({
            message: "Unauthorized"
        })
    }

    try{
        const decoded = jwt.verify(token,process.env.JWT_SECRET);

        req.user = { id: decoded.id };  
        if(!req.user){
            return res.status(401).json({ message: "Invalid token payload" });
        }

        console.log("Auth Successful")
        return next()
    }
    catch(err){
        console.log("An error is caught at auth", err)
        return res.status(401).json({
            message:"Unauthorized"
        })
    }

}

module.exports = auth;