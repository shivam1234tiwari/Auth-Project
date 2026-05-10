import bcrypt from "bcryptjs";

import User from "../models/User.js";

import generateToken from "../utils/generateToken.js";

// Register User
export const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({
        message: "User already exists",
      });
    }
// hash the password for does not see origin pasword
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
// new user creation 
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      token: generateToken(user._id),
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Login User
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
// to verify the user password to asign registered time password
    if (user && (await bcrypt.compare(password, user.password))) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        token: generateToken(user._id),
      });
    //   if not verify the user to redirect the login page
    } else {
      res.status(401).json({
        message: "Invalid Email or Password",
      });
    }
    // if any error to show error message
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get Profile
export const getProfile = async (req, res) => {
  res.json(req.user);
};

// Get All Users
export const getUsers = async (req, res) => {
  const users = await User.find().select("-password");

  res.json(users);
};

// Update User
export const updateUser = async (req, res) => {
  const user = await User.findById(req.params.id);

  if (user) {
    user.name = req.body.name || user.name;

    user.email = req.body.email || user.email;

    const updatedUser = await user.save();

    res.json(updatedUser);
  } else {
    res.status(404).json({
      message: "User Not Found",
    });
  }
};

// Delete User
export const deleteUser = async (req, res) => {
  const user = await User.findById(req.params.id);

  if (user) {
    await user.deleteOne();

    res.json({
      message: "User Deleted",
    });
  } else {
    res.status(404).json({
      message: "User Not Found",
    });
  }
};
