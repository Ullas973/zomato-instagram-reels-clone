const mongoose =require('mongoose')

const foodSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  video: {
    type: String, // not storin the file we will storethe url
    required: true,
  },
  description: {
    type: String,
  },
  foodPartner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "foodpartner" // this is taken from generation of food partner.model.js schema
  },
});

const foodModel = mongoose.model("food",foodSchema);
module.exports = foodModel;