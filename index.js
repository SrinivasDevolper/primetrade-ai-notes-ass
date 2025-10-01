const express = require("express");
const app = express();
const cors = require("cors");
const dotenv = require("dotenv").config();
const connectDB = require("./config/db");
const auth = require("./routes/auth");
const note = require("./routes/note");
const adminRoute = require("./routes/adminRoute");

app.use(cors());
app.use(express.json());

connectDB();

app.use("/api", auth);
app.use("/api", note);
app.use("/api/admin", adminRoute);

const port = process.env.PORT || 5500;
app.listen(port, () => {
  console.log(`Port is running on ${port}`);
});
