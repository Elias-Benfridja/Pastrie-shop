const jwt = require('jsonwebtoken');
function authenticate(req, res, next) {
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.split(' ')[1];
    
    if (!token){
            return res.status(401).json({message: "No token provided"});
        }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.admin = decoded;
        next();
    } catch(err){
        console.log(err);
        res.status(401).json({message: "Invalid or expired token"});
    }
}

module.exports = authenticate;