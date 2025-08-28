const mongoose = require("mongoose");

const connectToDB = async () => {
  try {
    const URI = process.env.MONGO_URI;
    if (!URI) {
      throw new Error("MONGO_URI is not defined in .env file");
    }

    // Connect to MongoDB
    await mongoose.connect(URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log("connected to db");
  } catch (err) {
    console.log("failed to connect", err);
    process.exit(1); // Stop the app if DB connection fails
  }
};

module.exports = connectToDB;
