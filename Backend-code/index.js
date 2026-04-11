const express = require("express");
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });
const app = express();
// require("dotenv").config();
const cors = require("cors");
const mongoose = require("mongoose");
app.use(cors());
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
app.use("/order" , orderRouter)
app.listen(PORT, (err) => {
  if (err) {
    console.log("App is not working!!!!!!:" + PORT);
  } else {
    console.log("App has started running");
  }
});
