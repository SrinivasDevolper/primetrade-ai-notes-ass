const userSchema = require("../models/userSchema");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const register = async (req, res) => {
  const { username, email, password, role = "user" } = req.body;
  try {
    if (!username || !email || !password || !role) {
      return res.status(400).json({ message: "Required All Fields" });
    }
    const findUser = await userSchema.findOne({ email });
    if (findUser) {
      return res.status(409).json({ message: "User Already Existed" });
    }
    createUser = new userSchema({
      username,
      email,
      password: await bcrypt.hash(password, 10),
      role,
    });
    await createUser.save();
    return res.status(201).json({ message: "User Registered Successfully" });
  } catch (error) {
    console.log(`Internal Server Error ${error}`);
    return res
      .status(400)
      .json({ message: `Internal Server Error ${error.message}` });
  }
};

const login = async (req, res) => {
  const { email, password } = req.body;
  try {
    if (!email || !password) {
      return res.status(400).json({ message: "Required All Fields" });
    }
    const findUser = await userSchema.findOne({ email });
    if (!findUser) {
      return res.status(404).json({ message: "User not found " });
    }
    const comparePassword = await bcrypt.compare(password, findUser.password);
    console.log(comparePassword, "ComparePass");
    if (!comparePassword) {
      return res.status(401).json({ message: "Incorrect Password" });
    }
    const payLoad = {
      user: findUser,
    };
    jwt.sign(
      payLoad,
      process.env.JWT_SECRET,
      { expiresIn: "1d" },
      (err, token) => {
        if (err) throw err;
        res.status(201).json({ token, message: "Login Successfully" });
      }
    );
  } catch (err) {
    console.log(`Internal Server Error ${err}`);
    return res
      .status(400)
      .json({ message: `Internal Server Error ${err.message}` });
  }
};

// controllers/authController.js
// @desc Get logged-in user profile
// @route GET /api/me
// @access Private
const getMe = async (req, res) => {
  try {
    // req.user is set by authMiddleware
    const user = await userSchema.findById(req.user._id).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({ user });
  } catch (err) {
    console.error("Error in /api/me:", err.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

module.exports = { register, login, getMe };
