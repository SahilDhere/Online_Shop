const jwt = require('jsonwebtoken');

const authMiddleware = async(req, res, next)=>{
    const authHeader = req.headers.authorization
    // console.log("Authorization Header:", authHeader);

    if(!authHeader || !authHeader.startsWith('Bearer ')){
        return res.status(400).json({message:"No Token Provided, Authorization denied"})
    }
    const token = authHeader.split(" ")[1];

    try {
        const decoded = jwt.verify(token,process.env.SECRET_KEY);
        req.user = decoded;
        next();

    } catch (error) {
        return res.status(401).json({message:"Invalid Token"})
    }
}

module.exports = authMiddleware;