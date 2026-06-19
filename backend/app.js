const dotenv = require("dotenv");
dotenv.config();
const mongoose = require("mongoose");
const express = require("express");
const userRoute = require("./routes/userRouter");
const categoryRoute = require("./routes/categoryRoute");
const errorHandler = require("./middleware/errorHandler");
const transactionRoute = require("./routes/transactionRoute");

const port = 5000;
const app = express();

//! mongo connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("DB connected");
  })
  .catch(() => {
    console.log("DB connection failed");
  });

//! middlewares
app.use(express.json());

app.use("/", userRoute);
app.use("/", categoryRoute);
app.use("/", transactionRoute);

//! error handler middleware must be below all your routes
app.use(errorHandler);

app.listen(port, () =>
  console.log(`server running on the port ${port} at http://localhost:${port}`),
);
