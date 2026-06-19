const express = require("express");
const categoryController = require("../controller/categoryController");
const mongoose = require("mongoose");
const auth = require("../middleware/auth");

const categoryRoute = express.Router();

categoryRoute.post("/category/create", auth, categoryController.create);
categoryRoute.get("/category/all", auth,  categoryController.fetch);
categoryRoute.put("/category/update/:id", auth,  categoryController.update);
categoryRoute.delete("/category/delete/:id", auth,  categoryController.delete);

module.exports = categoryRoute;
