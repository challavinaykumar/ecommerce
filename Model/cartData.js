const mongoose = require("mongoose")

const productCart = mongoose.Schema({
    product:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"carting"
    },
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"userDetail"
    },
    quantity:{
        type:String,
        default:1
    }

})

module.exports = mongoose.model("cart", productCart)