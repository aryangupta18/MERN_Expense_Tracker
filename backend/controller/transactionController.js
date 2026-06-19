const asynchandler = require("express-async-handler");
const Transaction = require("../model/Transaction");

const transactionController = {
  //! creating Transaction
  create: asynchandler(async (req, res) => {
    const { type, category, amount, date, description } = req.body;
    if (!type || !amount || !date || !category)
      throw new Error("Type, amount, category and date are required");
    console.log(Transaction);
    const trscn = await Transaction.create({
      user: req.user.id,
      type,
      category,
      amount,
      date,
      description,
    });
    res.json(trscn);
  }),
  //! fetching Transaction
  fetch: asynchandler(async (req, res) => {
    const { startDate, endDate, type, category } = req.query;
    const query = { user: req.user.id };
    if (startDate) {
      query.date = {
        $gte: new Date(startDate),
      };
    }
    if (endDate) {
      if (!query.date) {
        query.date = {};
      }
      query.date.$lte = new Date(endDate);
    }
    if (type) {
      query.type = type;
    }
    if (category) {
      if (category === "all") {
      } else if (category === "uncategorized") {
        query.category = "Uncategorized";
      } else {
        query.category = category;
      }
    }
    const transaction = await Transaction.find(query).sort({date: -1});
    res.status(200).json(transaction);
  }),
  //! updating Transaction
  update: asynchandler(async (req, res) => {
    const transaction = await Transaction.findById(req.params.id)
    const { type, category, amount, date, description } = req.body;
    if(transaction && transaction.user.toString() === req.user.id.toString()){
      console.log("done")
      if(type) transaction.type = type
      if(category) transaction.category = category
      if(amount) transaction.amount = amount
      if(date) transaction.date = date
      if(description) transaction.description = description
      const updatedTransaction = await transaction.save()
      res.json(updatedTransaction)
    }
  }),
  //! deleting Transaction
  delete: asynchandler(async (req, res) => {
    const transaction = await Transaction.findById(req.params.id)
    if(transaction && transaction.user.toString() === req.user.id.toString()){
      await Transaction.findByIdAndDelete(req.params.id)
      res.json({message: "transaction deleted"})
    }
  }),
};

module.exports = transactionController;