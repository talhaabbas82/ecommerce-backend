const mongoose = require("mongoose");
const User = require("../models/authModel")
const bcrypt = require("bcrypt");
const dotenv = require("dotenv");
const jwt = require("jsonwebtoken");
const saltRounds = 10;

dotenv.config();

const Signup = async (req, res) => {
  try {
    const { Name, Email, Password } = req.body;

    if (!Name || !Email || !Password) {
      return res.status(400).send({ message: "please fill all the fields" });
    }

    const exist = await User.findOne({ Email });
    if (exist) {
      return res.status(400).send({ message: "User already exists" });
    }

    const salt = await bcrypt.genSalt(saltRounds);
    const hashed = await bcrypt.hash(Password, salt);

    const newUser = await User.create({
      Name,
      Email,
      Password: hashed,
    });

    return res.status(201).send({
      message: "User created successfully",
      user: newUser,
    });
  } catch (error) {
    res.status(500).send({
      message: "Signup failed",
      error: error.message,
    });
  }
};

const Login = async (req, res) => {
  try {
    const { Email, Password } = req.body;
    if (!Email || !Password) {
      return res.send({ message: "please all the fields" });
    }
    const user = await User.findOne({ Email });
    if (!user) {
      return res.send({ message: "User not found" });
    }
    const token = jwt.sign({ id: user.id }, process.env.jWT_SECRET, {expiresIn: "1h"}); 
    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "lax",
      maxAge: 1 * 60 * 60 * 1000,
      secure: false,
    })

    
    const isMatch = await bcrypt.compare(Password, user.Password);
    if (!isMatch) {
      return res.send({ message: "Invalid credentials" });
    }

    return res.send({ message: "login successfully", user, token });
  } catch (error) {
    res.status(500).send({
      message: "Login failed",
      error: error.message,
    });
  }
};

const logout = async (req,res) => {
  try {
    res.clearCookie("token");
    res.send({message: "Logout successfully"});
  } catch (error) {
    res.status(500).send({
      message: "Logout failed",
      error:error.message,
    })
  }
}
module.exports = { Signup , Login,logout};
