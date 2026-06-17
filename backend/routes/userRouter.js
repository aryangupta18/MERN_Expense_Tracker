const express = require("express");
const userController = require("../controller/userController");
const mongoose = require("mongoose");
const auth = require("../middleware/auth");

const userRoute = express.Router();

userRoute.post("/user/reg", userController.register);
userRoute.post("/user/login", userController.login);
userRoute.get("/user/profile", auth, userController.profile);
userRoute.put("/user/change-pass", auth, userController.changePassword);
userRoute.put("/user/updateProfile", auth, userController.updateProfile);

module.exports = userRoute;
