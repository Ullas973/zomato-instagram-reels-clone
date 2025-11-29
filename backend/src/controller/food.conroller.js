const foodModel = require("../models/food.model");
const storageService = require('../services/storage.service') 
const {v4:uuid} = require('uuid');

async function createFood(req, res) {
  // as we have sent the data from the middleware that is we have created a separate object called foodPartner there
  //if we say *console.log(req.foodPartner)*  we get all the things from the moiddleware
  // console.log(req.foodPartner);
  // console.log(req.body);
  // console.log(req.file);

  const fileUploadResult = await storageService.uploadFile(req.file.buffer,uuid())  //so this calling function will generate a unique id and give
  // console.log(fileUploadResult)
  //now that i have consoled and saw the output what i should do now is actually create a food item in the database.

  //sp make use of foodmodel and create a food item in database

  const foodItem = await foodModel.create({
    name : req.body.name,
    description : req.body.description,
    video : fileUploadResult.url,
    foodPartner : req.foodPartner._id
  })



  res.status(201).json({
    message:"food created successfully",
    food:foodItem
  })
}


//this is the function to fetch the food items
async function getFoodItems(req,res){
  const foodItems = await foodModel.find({})
  res.status(200).json({
    message:"Food items fetched successfully",
    foodItems 
  })
}
//here we used the find function so that we can get all the food items no constraint


module.exports = {
  createFood,
  getFoodItems
};
