const express = require("express");
const transactionController = require("../controller/transactionController");
const auth = require("../middleware/auth");
const mongoose = require('mongoose');

const transactionRoute = express.Router();

transactionRoute.post("/transaction/create", auth, transactionController.create);
transactionRoute.get("/transaction/filter", auth,  transactionController.fetch);
transactionRoute.put("/transaction/update/:id", auth,  transactionController.update);
transactionRoute.delete("/transaction/delete/:id", auth,  transactionController.delete);

module.exports = transactionRoute;
