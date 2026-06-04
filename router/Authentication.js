const express = require("express")
const { signup, login, profile, forgetPassword, resetPassword } = require("../controller/Aunthetication")
const { authorization } = require("../controller/header")
const rateLimit = require("express-rate-limit")

const router = express.Router()

const limiter = rateLimit({
    windowMs :1*60*1000,
    max:3,
    message:"to many requests, please try again"
})
router.get("/",(req,res)=>{
    res.json("hello world")
})
router.post("/signup",signup)
router.post("/login",login)
router.get("/profile",authorization,profile)
router.post("/forgetPassword",forgetPassword)
router.post("/resetPassword",authorization, resetPassword)

module.exports = router