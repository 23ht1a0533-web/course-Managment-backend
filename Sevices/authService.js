const User = require("../Models/user");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Register service
exports.registerService = async (userData) => {
  try {
    const {
      name,
      email,
      password,
      role,
      phone,
      address,
    } = userData;

    // Check required fields
    if (!name || !email || !password) {
      throw new Error(
        "Please fill all required fields"
      );
    }

    // Check existing user
    const existingUser = await User.findOne({
      email,
    });

    if (existingUser) {
      throw new Error(
        "User already exists"
      );
    }

    // Encrypt password
    const salt = await bcrypt.genSalt(10);

    const hashedPassword =
      await bcrypt.hash(
        password,
        salt
      );

    // Create user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
      phone,
      address,
    });

    return {
      success: true,
      message:
        "User registered successfully",
      data: user,
    };
  } catch (error) {
    throw new Error(
      error.message
    );
  }
};

// Login service
exports.loginService = async (
  email,
  password
) => {
  try {
    // Check user
    const user =
      await User.findOne({
        email,
      });

    if (!user) {
      throw new Error(
        "User not found"
      );
    }

    // Compare password
    const isMatch =
      await bcrypt.compare(
        password,
        user.password
      );

    if (!isMatch) {
      throw new Error(
        "Invalid password"
      );
    }

    // Generate token
    const token = jwt.sign(
      {
        id: user._id,
        role: user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      }
    );

    return {
      success: true,
      message:
        "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    };
  } catch (error) {
    throw new Error(
      error.message
    );
  }
};

// Get user profile
exports.getProfileService =
  async (userId) => {
    const user =
      await User.findById(
        userId
      ).select("-password");

    if (!user) {
      throw new Error(
        "User not found"
      );
    }

    return user;
  };

// Delete user service
exports.deleteUserService =
  async (userId) => {
    const user =
      await User.findByIdAndDelete(
        userId
      );

    if (!user) {
      throw new Error(
        "User not found"
      );
    }

    return {
      message:
        "User deleted successfully",
    };
  };