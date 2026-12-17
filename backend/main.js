const express = require("express");
const cors = require("cors");
const { todoRouter } = require("./routes/todoRoutes.js");
const authRouter = require("./routes/authUser.js");
const { configDotenv } = require("dotenv");
const { connectDB } = require("./config/db.js");
configDotenv();
connectDB();

const app = express();
app.use(express.json({limit : "1mb"}))
app.use(
  cors({
    origin: "*",
  }),
);

app.use("/todos", todoRouter);
app.use("/", authRouter);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
