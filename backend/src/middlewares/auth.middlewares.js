const jwt = require('jsonwebtoken');

async function authArtist(req,res,next){ 
    const token = req.cookies.token;

    if(!token){
        return res.status(401).json({
            message : "Unauthorized: no token"
        })
    }

    try{
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
            if(decoded.role !== "artist"){
                return res.status(403).json({
                    message : 'you dont have access to create a music'
                })
            }

            req.user = decoded;
            next();
    
    
        } catch(error){
            console.log(error);
            return res.status(401).json({
                message : "Unauthorized: invalid token"
            })
        }
}

async function authUser(req,res,next){
    const token = req.cookies.token;

    if(!token){
        return res.status(401).json({
            message : "Unauthorized: no token"
        })
    }

    try{
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            req.user = decoded;

            next();
    
        } catch(error){
            console.log(error);
            return res.status(401).json({
                message : "Unauthorized: invalid token"
            })
        }

}
  
module.exports = {authArtist, authUser};
