const userModel = require("../models/user.model");
const FoodPartnerModel = require("../models/foodpartner.model"); 
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const foodPartnerModel = require("../models/foodpartner.model");



async function registerUser(req, res) {
  const { fullName, email, password } = req.body;

  const isUserAlreadyExists = await userModel.findOne({ email });

  if (isUserAlreadyExists) {
    return res.status(400).json({
      message: "User already registered",
    });
  }
  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await userModel.create({
    fullName,
    email,
    password: hashedPassword,
  });

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

  res.cookie("token", token);
  res.status(201).json({
    message: "User Registered Successfully",
    user: {
      _id: user._id,
      email: user.email,
      fullName: user.fullName,
    }
  });
}

//this is not only the controller which will be made in this file sooo..

async function loginUser(req, res) {
   const {email, password} =req.body;

   const user = await userModel.findOne({email})

   if(!user){
    res.status(400).json({
      message:"Invalid email or password"
    })
   }

   const isPasswordValid = await bcrypt.compare(password, user.password);
   
   if(!isPasswordValid){
    res.status(400).json({
      message: "Invalid email or password",
    });
   }

   const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

   res.cookie("token", token);
   res.status(200).json({
     message: "User logged in Successfully",
     user: {
       _id: user._id,
       email: user.email,
       fullName: user.fullName,
     },
   });

}

async function logoutUser(req,res){
   res.clearCookie("token","")
   res.status(200).json({
    message:"user logged out successfully"
   })
}

//The below api routes are for the food

async function registerFoodPartner(req,res){
  const {name,email, password} = req.body;
  const isUserAlreadyExists = await foodPartnerModel.findOne({email})

  if(isUserAlreadyExists){
    return res.status(400).json({
      message:"Food partner already exists"
    })
  }
  const hashedPassword = await bcrypt.hash(password,10); //password is hashed here before creating the user
  const foodpartner = await foodPartnerModel.create({
    name,
    email,
    password:hashedPassword //here not sending the plain text password we are sending the database the already hashed password
  })
   const token = jwt.sign({id:foodpartner._id},
  process.env.JWT_SECRET)

  res.cookie("token", token)
  res.status(201).json({
    message: "Food partner registered successfully",
    foodpartner:{
      _id:foodpartner._id,
      email:foodpartner.email,
      name:foodpartner.name
    }
  })


}

async function loginFoodPartner(req,res){
  const {email,password}=req.body;

  const foodpartner = await foodPartnerModel.findOne({email})
  if(!foodpartner){
    return res.status(400).json({
      message:"Invalid email or password"
    })
  }
  
  const isPasswordValid = await bcrypt.compare(password,foodpartner.password);
  
  if(!isPasswordValid){
    return res.status(400).json({
      message:"Invalid email or password"
    })
  }

  const token = jwt.sign({id:foodpartner._id,},process.env.JWT_SECRET);

  res.cookie("token",token)
  res.status(200).json({
    message:"User logged in successfully",
    foodpartner:{
      _id: foodpartner._id,
      email:foodpartner.email,
      name:foodpartner.name
    }
  })

}

async function logoutFoodPartner(req,res){
  res.clearCookie("token");
  res.status(200).json({
    message:"Food partner logged out successfully"
  })
}




module.exports = {
  registerUser,
  loginUser,
  logoutUser,
  registerFoodPartner,
  loginFoodPartner,
  logoutFoodPartner,
};
