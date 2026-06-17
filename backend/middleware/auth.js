const jwt = require("jsonwebtoken")

const auth = async(req,res,next)=>{
    const token = req.header("Authorization").split(" ")[1];
    if(!token){
        res.json({message:"No token, authorization denied"})
    }
    const verifyToken = jwt.verify(token, process.env.JWT_SECRET, (err,decoded)=>{
        if(err){
            return false
        } else{
            return decoded
        }
    })
    if(!verifyToken){
        const err = new Error("Token verification failed, authorization denied")
        next(err)
    } else {
        req.user = verifyToken
        next()
    }
}

module.exports = auth;