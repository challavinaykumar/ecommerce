const mongoose = require("mongoose");

const productDetails =new mongoose.Schema(
  {
    title: {
      required: true,
      type: String,
    },
    price: {
      required: true,
      type: Number,
    },
    description: String,
    image: {
      type: String,
      required: true,
    },
    brand: {
      type: String,
      required:true
    },
  },
  { timeStamps: true },
);

module.exports = mongoose.model("carting",productDetails)
