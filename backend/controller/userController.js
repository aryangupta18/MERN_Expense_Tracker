const asynchandler = require("express-async-handler");
const jwt = require("jsonwebtoken");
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

  //! login
  login: asynchandler(async (req, res) => {
    const { email, password } = req.body;

    // validation
    if (!email || !password) {
      res.status(400);
      throw new Error("Please fill all the fields");
    }

    const user = await User.findOne({ email });

    if (!user) {
      res.status(400);
      throw new Error("Invalid credentials");
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      res.status(400);
      throw new Error("Invalid credentials");
    }

    const token = jwt.sign({ id: user._id }, "secretkey", { expiresIn: "1d" });

    res.status(200).json({
      message: "Login successful",
      token,
      id: user._id,
    });
  }),

  //! profile
  profile: asynchandler(async (req, res) => {
    const user = await User.findById("6a2564f688539bb34a80db92");
    if (!user) {
      res.status(404);
      throw new Error("User not found");
    }
    res.json(user);
  }),

  //! changing password
  changePassword: asynchandler(async (req, res) => {
    const { newPassword } = req.body;
    const user = await User.findById(req.user.id);

    if (!user) {
      res.status(400);
      throw new Error("user not found");
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);

    user.password = hashedPassword;

    await user.save();

    res.json({ message: "password changed successfully" });
  }),

  //! update profile
  updateProfile: asynchandler(async (req, res) => {
    const { email, username } = req.body;
    const updatedUser = await User.findByIdAndUpdate(
      req.user.id,
      {
        username,
        email,
      },
      {
        new: true,
      },
    );
    res.json({message: "user profile updated successfully", updatedUser});
  }),
};

module.exports = userController;
