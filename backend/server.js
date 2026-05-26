require("dotenv").config();
const express = require("express");
const cors = require("cors");
const dbConnect = require("./db/dbConnect");

const UserRouter = require("./routes/UserRouter");
const PostRouter = require("./routes/PostRouter");
const NewsRouter = require("./routes/NewsRouter");

const app = express();
const PORT = process.env.PORT || 8080;

dbConnect();

app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

app.use("/api/users", UserRouter);
app.use("/api/posts", PostRouter);
app.use("/api/news", NewsRouter);

app.get("/", (req, res) => {
  res.json({ message: "Blog Management API is running" });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
