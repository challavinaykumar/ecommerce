const db = require("../Model/userDetails");

const bcrypt = require("bcrypt");
const jw = require("jsonwebtoken");

let secretKey = "13245trfgfsdgfg";

const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: "dodalaakshay999@gmail.com",
    pass: "qdav jpyg fthj vldr",
  },
});

exports.signup = async (req, res) => {
  const { username, email, password, confirmPassword } = req.body;
  if (password != confirmPassword) {
    return res.status(404).json({ message: " invalid password" });
  }

  const encryptPassword = bcrypt.hashSync(password, 10);

  await db.create({ username, email, password: encryptPassword });

  transporter.sendMail({
    from: "dodalaakshay999@gmail.com",
    to: email,
    subject: "created Account",
    text: "welcome to abc ",
    html: `<div><h1>Welcome ${username} </h1> <p>${username} succfu;lly account created</p></div>`,
  });

  res.status(200).json({ message: "created" });
};

exports.login = async (req, res) => {
  const { email, password } = req.body;

  const data = await db.findOne({ email });
  //   if(data){
  //   let comparePassword = bcrypt.compareSync(password,data.password)
  //   console.log(comparePassword)
  // }
  if (!data) {
    return res.json({ message: "invalid credits" });
  }

  let comparePassword = bcrypt.compareSync(password, data.password);

  if (!comparePassword) {
    return res.status(404).json({ message: "invalid" });
  }

  let payload = {
    id: data._id,
    name: data.username,
    email: data.email,
    role: data.role,
  };

  
  const jwt = await jw.sign(payload, secretKey, {
    expiresIn: "1h",
  });
  res.status(200).json({ message: "login ", data: jwt });
};

exports.profile = async (req, res) => {
  const { email, name } = req.user;

  res.status(200).json({ message: "fetched", data: { email, name } });
};

// exports.forgetPassword = async (req, res) => {
//   const { email } = req.body;

//   let data = await db.findOne({ email });
//   if (!data) {
//     return res.status(404).json({ message: "email not exists" });
//   }

//   res.status(200).json({ message: "user exists", status: true, data });
// };

// exports.resetPassword = async (req, res) => {
//   const { id, password, confirmPassword } = req.body;
//   if (password != confirmPassword) {
//     return res.json("not matching the password");
//   }

//   let data = await db.findByIdAndUpdate(id, { password }, { new: true });

//   res.status(200).json("updated successful");
// };

exports.forgetPassword = async (req, res) => {
  const { email } = req.body;

  let data = await db.findOne({ email });
  if (!data) {
    return res.status(404).json({ message: "email not exists" });
  }

  let payload = {
    id: data._id,
    email: email,
    name: data.username,
  };
  let token = jw.sign(payload, secretKey, {
    expiresIn: "5m",
  });

  transporter.sendMail({
    from: "dodalaakshay999@gmail.com",
    to: email,
    subject: "reset Password",
    html: `<a href=http://localhost:3000/forgetPassword/${token}>click here to reset password</a>`,
  });

  res.status(200).json({ message: "user exists", status: true });
};

exports.resetPassword = async (req, res) => {
  const { password, confirmPassword } = req.body;
  if (password != confirmPassword) {
    return res.json("not matching the password");
  }

  let data = await db.findByIdAndUpdate(
    req.user.id,
    { password },
    { new: true },
  );

  transporter.sendMail({
    from: "dodalaakshay999@gmail.com",
    to: email,
    subject: "reset Password",
    text: "succefully password rested",
    // html:`<a href=http://localhost:3000/forgetPassword/${token}>click here to reset password</a>`
  });

  res.status(200).json("updated successful");
};
