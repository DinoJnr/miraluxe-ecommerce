const express = require("express");
const path = require("path");
const cors = require("cors");
const mongoose = require("mongoose");


require("dotenv").config(); 

const app = express();


app.use(cors({
  origin: "*", 
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const URI = process.env.MONGO_URI;

mongoose
  .connect(URI)
  .then(() => {
    console.log("mongoose has been successfully connected");
  })
  .catch((err) => {
    console.log("mongodb not connecting");
    console.log(err);
  });

const PORT = process.env.PORT || 10000;

const userRouter = require("./routes/user.route");
const adminRouter = require("./routes/admin.route");
const uploadRouter = require("./routes/upload.route");
const orderRouter = require("./routes/order.route");

app.use("/user", userRouter);
app.use("/upload", uploadRouter);
app.use("/admin", adminRouter);
app.use("/order", orderRouter);

app.listen(PORT, (err) => {
  if (err) {
    console.log("App is not working!!!!!!:" + PORT);
  } else {
    console.log(`App has started running on port ${PORT}`);
  }
});