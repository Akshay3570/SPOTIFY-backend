const jwt = require('jsonwebtoken')

async function authArtist(req,res,next) {
    const token = req.cookies.token
        if(!token){
            return res.status(409).json({
                message:"unauthorised"
            })
        }
        try{
            const decoded = await jwt.verify(token,process.env.JWT_SECRET)
            if(decoded.role !== 'artist'){
                return res.status(403).json({
                    message:"you dont have the access"
                })
            }

            req.user = decoded
            next()
            }catch(err){
                return res.status(409).json({
                    message:"unauthorized"
                })
            }
}

module.exports = {authArtist}
    