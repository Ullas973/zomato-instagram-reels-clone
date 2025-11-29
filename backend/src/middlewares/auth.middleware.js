const foodPartnerModel = require("../models/foodpartner.model")
const userModel = require("../models/user.model")
const jwt = require('jsonwebtoken');

async function authFoodPartnerMiddleware (req,res,next){
    const token = req.cookies.token;
    if(!token){
       return res.status(401).json({
            message:"please login first"
        })
    }
    //if the token not present just return with a respoonse that you have to login first and then only can proceed
    
    //if the token is present then we have to check whether the token is correct or not right so the below logic

    //why try and catch andre if the token is correct and matches then we get the data in object form into the decoded variable but if the match doesnt happen then jwt.verify will return the array which should be handled in catch block. 

    try{
       
      const decoded =  jwt.verify(token,process.env.JWT_SECRET)
      //if token match hua then all the data is present in the decoded variable isse kya kare andre:
      const foodPartner = await foodPartnerModel.findById(decoded.id);
      req.foodPartner = foodPartner; // there was no field called foodPartner in the req no field like that we are actually creating a field here 
      next();

    }catch(err){
        return res.status(401).json({
            message:"Invalid token"
        })
    }

}

async function authUserMiddleware(req,res,next){
   const token = req.cookies.token;
   if(!token){
    return res.status(401).json({
        message:"Please login first"
    })
   }
   try{
     const decoded = jwt.verify(token,process.env.JWT_SECRET)
     const user = await userModel.findById(decoded.id)
     req.user = user;
     next()
    
    }catch(err){
        return res.status(401).json({
          message:"Invalid token"  
        })
    }

}


module.exports = {
    authFoodPartnerMiddleware,
    authUserMiddleware
}