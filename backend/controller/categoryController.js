const asynchandler = require("express-async-handler");
const Category = require("../model/Category")

const categoryController = {
  //! creating category
  create: asynchandler(async (req, res) => {
    const { name, type } = req.body;
    if (!name || !type) {
      throw new Error("name and type are required for category");
    }

    const normalisedname = name.toLowerCase();

    //! check if type is valid
    const validTypes = ["income", "expense"];

    if (!validTypes.includes(type.toLowerCase())) {
      throw new Error("not a valid type");
    }

    //! check if category already exist
    const categ = await Category.findOne({
      name: normalisedname,
      user: req.user.id,
    });
    if(categ){
        throw new Error('category'+ categ.name +' already exist')
    }

    const createCategory = await Category.create({
        name: normalisedname,
        type,
        user: req.user.id
    })

    res.status(200).json(createCategory)
  }),
  //! fetching category
  fetch: asynchandler(async (req, res) => {
    const category = await Category.find({user: req.user.id})
    res.status(200).json(category)
  }),
  //! updating category
  //! deleting category
};

module.exports = categoryController;
