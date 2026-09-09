const jwt = require("jsonwebtoken");

exports.generateToken = (payload)=>{

    const secret = process.env.JWT_SECRET;

    if(!secret){
        throw new Error("JWT_SECRET is missing from environment variables.");
    }

    const token = jwt.sign(payload,secret,{expiresIn:"1h"});
    
    return token;
}

