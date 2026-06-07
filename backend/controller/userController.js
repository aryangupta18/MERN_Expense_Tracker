const asynchandler = require("express-async-handler");
const User = require("../model/User").default;
const bcrypt = require("bcryptjs");

const userController = {
  //! register
  register: asynchandler(async (req, res) => {
    const { username, email, password } = req.body;
    
    // validation
    if (!username || !email || !password) {
      res.status(400);
      throw new Error("Please fill all the fields");
    }

    // if user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      res.status(400);
      throw new Error("User already exists");
    }

    // hashing password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // save user to db
    const user = await User.create({
      username,
      email,
      password: hashedPassword,
    });

    res.json({ username: user.username, email: user.email, id: user._id });
  }),
};

module.exports = userController;
