const jwt = require("jsonwebtoken")
const nodemailer = require("nodemailer")

let secretKey = "13245trfgfsdgfg"


exports.authorization = async(req,res,next)=>{

    try{
        const header = req.headers.authorization.split(" ")[1]

        if(!header){
            return res.status(500).json({message:"token is is not"})

        }
    const verify = jwt.verify(header,secretKey)
    req.user = verify
    next()
    }catch(err)
    {
        if(err instanceof jwt.TokenExpiredError){
            return res.json({message:"token expires"})
        
        }else if(err instanceof jwt.NotBeforeError){
             return res.json({message:"token is not active"})
        }
        else if(err instanceof jwt.JsonWebTokenError){
            return res.status(500).json({message:"invalid token"})
        }
    }
    
}

// qdav jpyg fthj vldr