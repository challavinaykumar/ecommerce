const express = require("express")
const { createProduct, getProduct, updateProduct, deleteProduct, addToCart, getCart } = require("../controller/productdata")
const { authorization } = require("../controller/header")
// const { addToCart } = require("../controller/quantity")

const router = express.Router()


router.post("/product",createProduct)
router.get("/getProduct",getProduct)
router.put("/Product/:id",updateProduct)
router.delete("/Product/:id",deleteProduct)
router.post("/addToCart",authorization, addToCart)
router.get("/getcart",authorization,getCart)






module.exports = router