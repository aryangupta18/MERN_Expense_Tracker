const express = require("express");
const userController = require("../controller/userController");
const mongoose = require("mongoose");

const userRoute = express.Router();

userRoute.post("/user/reg", userController.register);
userRoute.post("/user/login", userController.login);

module.exports = userRoute;
