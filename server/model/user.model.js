const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: 6,
    },
    product: [
      {
        type: mongoose.Schema.ObjectId,
        ref: "products",
      },
    ],
  },
  { timestamps: true }
  // Adds createdAt & updatedAt automatically
);

const userModel = mongoose.model("users", userSchema);

module.exports = userModel;
