const express = require("express");
const app = express();
const cors = require("cors");
const userRouter = require("./router/user.router");
const productRouter = require("./router/product.route");
const connectToDB = require("./config/db");
const dotenv = require("dotenv");
dotenv.config();
connectToDB();

app.use(express.json());
app.use(cors());

app.use("/api/users", userRouter);
app.use("/api/product", productRouter);

app.get("/", (req, res) => {
  res.json({
    message: "Server up and running ",
  });
});

const port = process.env.PORT || 5000;

app.listen(port, () => console.log(`i am listening on port ${port}`));
