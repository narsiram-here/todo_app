const User = require("../models/user.js");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const signUp = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Name, email, and password are required",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res.status(409).json({
        message: "Email already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword,
    });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "30d",
    });
    console.info("Signup JWT created:", Boolean(token));

    res.status(201).json({
      message: "Signup successfully",
      token,
    });

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Name, email, and password are required",
      });
    }

    const passwordPattern = /^(?=.*[!@#$%^&*]).{8,}$/;

    if (!passwordPattern.test(password)) {
      return res.status(400).json({
        message:
          "password must be at least 8 characters and include one symbol (!@#$%^&*).",
      });
    }
  } catch (error) {
    console.error("Signup failed:", error);
    res.status(500).json({ message: "Failed to Signup" });
  }
};

const logIn = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required!",
      });
    }

    const checkUser = await User.findOne({ email });
    if (!checkUser) {
      return res.status(400).json({
        message: "User already exit!",
      });
    }

    const checkPassword = await bcrypt.compare(password, checkUser.password);
    if (!checkPassword) {
      return res.status(400).json({
        message: "invaild email or password",
      });
    }

    const token = jwt.sign({ id: checkUser._id }, process.env.JWT_SECRET, {
      expiresIn: "30d",
    });
    console.info("Login JWT created:", Boolean(token));

    res.status(200).json({
      message: "Login Successfully",
      token,
    });
  } catch (error) {
    console.error("Login failed:", error);
    res.status(500).json({ message: "Failed to login" });
  }
};

module.exports = { signUp, logIn };
