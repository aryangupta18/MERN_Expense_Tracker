const dotenv = require("dotenv");
dotenv.config();
const mongoose = require('mongoose')
const express = require("express");
const userRoute = require("./routes/userRouter");
 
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

//! middleware
app.use(express.json()) 

app.use("/", userRoute);


app.listen(port, () =>
  console.log(`server running on the port ${port} at http://localhost:${port}`),
);
