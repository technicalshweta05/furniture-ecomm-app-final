let express = require("express");
let webRoutes = express.Router(); //api create
const authRoutes=require("./authRoutes")
const orderRoutes = require("./orderRoutes");

webRoutes.use("/auth", authRoutes); //authRoutes call
webRoutes.use("/order", orderRoutes); //orderRoutes call

module.exports = webRoutes;