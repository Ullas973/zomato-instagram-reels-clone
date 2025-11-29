const express = require('express');
const foodController = require("../controller/food.conroller");
const authMiddleware = require("../middlewares/auth.middleware") 
const multer = require('multer')
const router = express.Router();


const upload = multer({
    storage: multer.memoryStorage()
})


/* POST /api/food/ and protected{because only the food partner should be able to access normal user should not be able to add } this is the route we are specifying here:*/ 
router.post("/",authMiddleware.authFoodPartnerMiddleware,upload.single("video"),foodController.createFood) //now both the middleware and the controlto this api are both required and added 

//GET /api/food {protected}
router.get("/",authMiddleware.authUserMiddleware,
    foodController.getFoodItems
)



module.exports = router;