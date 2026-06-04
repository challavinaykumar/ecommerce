// const cart = require("../../../../../AppData/Local/Temp/cd901ec2-9061-42ec-aa55-c9b1211fff40_db.zip.f40/db/Model/cart");
const data = require("../Model/ProductDb");
const carting = require("../Model/cartData");
const ejs = require("ejs");
const path = require("path");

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

exports.createProduct = async (req, res) => {
  const { title, price, image, description, brand } = req.body;
  const craete = await data.create({ title, price, image, description, brand });

  res.status(200).json({ message: "product Created", data: { craete } });
};

exports.getProduct = async (req, res) => {
  let get = await data.find();

  res.status(200).json({ message: "product Created", data: { get } });
};

exports.updateProduct = async (req, res) => {
  const { id } = req.params;
  const { title, price, image, description, brand } = req.body;
  const updatedProduct = await data.findByIdAndUpdate(
    id,
    { title, price, image, description, brand },
    { new: true },
  );
  res.status(200).json({ message: "updated", data: updatedProduct });
};

exports.deleteProduct = async (req, res) => {
  const { id } = req.params;
  const product = await data.findByIdAndDelete(id);
  res.status(200).json({ message: "deleted", data: product });
};

exports.addToCart = async (req, res) => {
  const { productId, quantity } = req.body;
  const userId = req.user.id;
  const cartItem = await carting.findOne({
    user: userId,
    product: productId,
  });

  if (!cartItem) {
    await carting.create({
      user: userId,
      product: productId,
      quantity: Number(quantity),
    });
    return res.status(200).json({ message: "product added to cart" });
  } else {
    cartItem.quantity += Number(quantity);

    await cartItem.save();
  }
  res.status(200).json({ message: "successfully cart quantity updated" });
};

exports.getCart = async (req, res) => {
  const userId = req.user.id;

  let user = req.user;
  const cart = await carting
    .find({
      user: userId,
      
    })
    .populate({
      path: "user",
      select: "-password -role -email",
    })
    .populate("product");

    console.log(cart)
  let html = await ejs.renderFile(path.join(__dirname, "../views/cart.ejs"), {
    cart,
    user,
  });

  await transporter.sendMail({
    from: user.email,
    to: "dodalaakshay999@gmail.com",
    subject: "cart items",
    html,
  });

  res.status(200).json({ message: "succefully fetched", data: cart });
};
