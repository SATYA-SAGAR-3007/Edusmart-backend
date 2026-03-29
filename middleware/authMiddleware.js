const jwt = require("jsonwebtoken")

const SECRET = "edusmart_secret_key"

exports.verifyToken = (req,res,next)=>{

const header = req.headers.authorization

if(!header){
return res.status(403).json({message:"No token"})
}

const token = header.split(" ")[1]

try{

const decoded = jwt.verify(token,SECRET)

req.user = decoded

next()

}
catch(err){
return res.status(401).json({message:"Invalid token"})
}

}