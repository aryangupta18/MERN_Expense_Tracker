const asynchandler = require("express-async-handler");
const Category = require("../model/Category");
const Transaction = require("../model/Transaction");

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
    if (categ) {
      throw new Error("category" + categ.name + " already exist");
    }

    const createCategory = await Category.create({
      name: normalisedname,
      type,
      user: req.user.id,
    });

    res.status(200).json(createCategory);
  }),
  //! fetching category
  fetch: asynchandler(async (req, res) => {
    const category = await Category.find({ user: req.user.id });
    res.status(200).json(category);
  }),
  //! updating category
  update: asynchandler(async (req, res) => {
    const category = await Category.findById(req.params.id);
    const { type, name } = req.body;
    const normalizedname = name?.toLowerCase();
    const oldname = category.name;
    if (category && category.user.toString() === req.user.id.toString()) {
      if (type) category.type = type;
      if (name) category.name = normalizedname;
      const updatedCategory = await category.save();
      //! update category name in transaction collection
      if (oldname !== updatedCategory.name) {
        await Transaction.updateMany(
          {
            user: req.user.id,
            category: oldname,
          },
          { $set: { category: updatedCategory.name } },
        );
      }
      res.json(updatedCategory);
    } else {
      res.status(404);
      throw new Error("category not found");
    }
  }),
  //! deleting category
  delete: asynchandler(async (req, res) => {
    const category = await Category.findById(req.params.id);
    if (category && category.user.toString() === req.user.id.toString()) {
      const defaultcategory = "uncategorized"
      await Transaction.updateMany(
        {
          user: req.user.id,
          category: category.name,
        },
        { $set: { category: defaultcategory } },
      );
      await Category.findByIdAndDelete(req.params.id);
      res.json({ message: "category deleted" });
    } else {
      res.status(404);
      throw new Error("category not found");
    }
  }),
};

module.exports = categoryController;
