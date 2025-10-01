const mongoose = require("mongoose");
const dotenv = require("dotenv");
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("Connected to MongoDB using Mongoose!");
  } catch (err) {
    console.log(`Error connecting to MongoDB with Mongoose: ${err}`);
  }
};

module.exports = connectDB;
