// const express = require("express");
// const cors = require("cors");
// const jwt = require("jsonwebtoken");
// const app = express();
// const db = require("mongoose")
// db.connect("mongodb://localhost:27017/ecommrece")
// const router = require("./router/Authentication")
// app.use(express.json());
// app.use(cors());
// app.use(router)
// let secret = "fdhvsbkjl=--npaslcx c";
// app.get("/login", (req, res) => {
//   let payload = {
//     name: "akshay",
//     location: "hyd",
//   };
//   let token = jwt.sign(payload, secret, {
//     expiresIn: "30m",
//     // notBefore:"24h"
//   });
//   res.json(token);
// });
// app.get("/profile",(req,res)=>{
//   let token = req.headers.authorization;
// console.log(token)
//   let verify = jwt.verify(token,secret)
//   res.json({verify})
// })

// app.listen(3000, () => {
//   console.log("server started.....");
// });

const express = require("express");
require("dotenv").config();

const mongoose = require("mongoose");

// const dns = require("dns").promises;
// dns.setServers(["8.8.8.8", "8.8.4.4"]);
const cors = require("cors");

console.log("MONGOURL:", process.env.MONGOURL);
console.log("PORT:", process.env.PORT);

mongoose
  .connect(process.env.MONGOURL)
  .then(() => {
    console.log("MongoDB Connected");
  })
  .catch((err) => {
    console.log("Error Name:", err.name);
    console.log("Error Message:", err.message);
    console.log(err);
  });

// db.connect(process.env.MONGOURL)
//   .then(() => console.log("Connected"))
//   .catch((err) => console.error(err));

const rateLimit = require("express-rate-limit");
const protectedRoutes = require("./router/Authentication");
const productRoutes = require("./router/productRoutes");

// const limiter = rateLimit({
//     windowMs :1*60*1000,
//     max:3,
//     message:"to many requests, please try again"
// })
const app = express();
app.use(express.json());
app.use(cors());
// app.use(limiter)
app.use(protectedRoutes);
app.use(productRoutes);

app.use((req, res) => {
  res.status(404).json({ message: "not ound any details." });
});

app.listen(process.env.PORT, () => {
  console.log("server started.....");
});

