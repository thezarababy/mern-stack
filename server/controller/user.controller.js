const userModel = require("../model/user.model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// Get one user by ID
const getSingleUser = async (req, res) => {
  try {
    const getOneUser = await userModel.findById(req.params.id);
    res.status(200).json({
      message: "single user gotten successfully",
      data: getOneUser,
    });
  } catch (err) {
    res.status(500).json({
      message: "An error occurred",
      error: err.message,
    });
  }
};

const getAllUsers = async (req, res) => {
  try {
    const users = await userModel.find();
    res.status(200).json({
      data: users,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "An error occurred",
      error: err.message,
    });
  }
};

const signUp = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const genSalt = await bcrypt.genSalt(10);
    const hashedpassword = await bcrypt.hash(password, genSalt);
    const signUpUser = await userModel.create({
      name,
      email,
      password: hashedpassword,
    });
    res.status(201).json({
      message: "user created successfully",
      data: signUpUser,
    });
  } catch (err) {
    res.status(400).json({
      message: "An error occurred",
      error: err.message,
    });
  }
};

const signIn = async (req, res) => {
  try {
    const { email, password } = req.body;
    //check if email exist on the database
    const usermail = await userModel.findOne({ email });

    if (usermail) {
      //check if password match what is on the database
      const checkPassword = await bcrypt.compare(password, usermail.password);
      if (checkPassword) {
        //give user a token
        const token = jwt.sign({ _id: usermail._id }, "SeCrEtEkEy", {
          expiresIn: "1h",
        });
        const { password, ...info } = usermail._doc;
        res.status(200).json({
          message: "Signedin Succ",
          data: token,
        });
      } else {
        res.status(400).json({
          message: "Incorrect Password",
        });
        return;
      }
    } else {
      res.status(400).json({
        message: "Mail not found",
      });
      return;
    }
  } catch (error) {
    console.log(error);
    res.status(400).json({
      message: "Error Signing In user",
      data: error,
    });
  }
};

module.exports = { getAllUsers, signUp, getSingleUser, signIn };
