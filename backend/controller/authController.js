const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Auth = require("../models/authModel");

const authController = {
  signUp: async (req, res) => {
    try {
      const { name, email, password, role } = req.body;
      if (!name || !email || !password) {
        return res.status(400).json({
          message: "incomplete information",
        });
      }
      const existUser = await Auth.findOne({ email });
      if (existUser) {
        return res.status(409).json({
          message: "user already exist",
        });
      }
      const hashedPassword = await bcrypt.hash(password, 10);

      const signUpData = await Auth.create({
        name,
        email,
        password: hashedPassword,
        role,
      });

      return res.status(201).json({
        message: "user authenticated successfully",
        data: signUpData,
      });
    } catch (error) {
      return res.send(error);
    }
  },
  signIn: async (req, res) => {
    try {
      const { email, password } = req.body;
      if (!email || !password) {
        return res.status(400).json({ message: "Incomplete request" });
      }
      const user = await Auth.findOne({ email });
      if (!user) {
        return res.status(400).json({ message: "User not found" });
      }

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(400).json({
          message: "password does not match",
        });
      }
      const payload = {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      };
      const token = jwt.sign(payload, process.env.JWT, { expiresIn: "1d" });
      return res.status(200).json({
        message: "user logged in successfully",
        user,
        token,
      });
    } catch (error) {
      return res.status(400).json(error);
    }
  },
  profile: async (req, res) => {
    try {
      const profileData = await Auth.findById(req.user.id);
      if (!profileData) {
        return res.status(401).json({
          message: "No user found",
        });
      }
      return res.status(200).json({
        message: "view profile successfull",
        profileData,
      });
    } catch (error) {
      return res.status(500).json({
        message: "some thing went wrong",
      });
    }
  },
  updateUser: async (req, res) => {
    try {
      const { name, email } = req.body;

      const updatedUser = {
        name,
        email,
      };
      const updatedData = await Auth.findByIdAndUpdate(
        req.user.id,
        updatedUser,
        { new: true },
      );
      return res.json({
        message: "user data updated",
        updatedData,
      });
    } catch (error) {
      return res.send(error);
    }
  },
  deleteUser: async (req, res) => {
    try {
      const id = req.user.id;
      const deleteData = await Auth.findByIdAndDelete(id);
      return res.status(200).json({
        message: "user deleted",
        deleteData,
      });
    } catch (error) {
      return res.status(500).json({
        message: "server error",
      });
    }
  },
  viewAll: async (req, res) => {
    try {
      const users = await Auth.find();

      return res.status(200).json({
        message: "view all successfull",
        users,
      });
    } catch (error) {
      return res.status(500).json({
        message: "some thing went wrong",
      });
    }
  },
};

module.exports = authController;
