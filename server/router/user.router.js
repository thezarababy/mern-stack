const express = require("express");
const router = express.Router();
const {
  signUp,
  signIn,
  getAllUsers,
  getSingleUser,
} = require("../controller/user.controller");
const authValidator = require("../middleware/authvalidator");

router.route("/getoneuser/:id").get(getSingleUser);
router.route("/signup").post(signUp);
router.route("/signin").post(signIn);
router.route("/getalluser").get(getAllUsers);

router.get("/", authValidator);

module.exports = router;
