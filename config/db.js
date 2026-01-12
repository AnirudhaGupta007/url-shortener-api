const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected successfully");
  } catch (err) {
    console.error("DB connection error:", err.message);
    setTimeout(() => process.exit(1), 1000);
  }
};

module.exports = connectDB;
