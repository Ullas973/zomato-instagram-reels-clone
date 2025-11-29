const express = require("express");
const authController = require("../controller/auth.controller");

const router = express.Router();

router.post("/user/register", authController.registerUser); //so logic for this api will be written in auth.controller.js file

router.post("/user/login", authController.loginUser);

router.get("/user/logout", authController.logoutUser);

//below are the routes for the food partner login logout and register

router.post("/foodPartner/register",authController.registerFoodPartner);

router.post("/foodPartner/login",
authController.loginFoodPartner);

router.get("/foodPartner/logout",
authController.logoutFoodPartner);


module.exports = router;
