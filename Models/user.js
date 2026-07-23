const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    // Basic Details
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
      maxlength: 50,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
      minlength: 6,
    },

    phone: {
      type: String,
      default: "",
    },

    gender: {
      type: String,
      enum: ["male", "female", "other"],
      default: "other",
    },

    dateOfBirth: {
      type: Date,
    },

    // User Role
    role: {
      type: String,
      enum: [
        "admin",
        "teacher",
        "student",
      ],
      default: "student",
    },

    // Address
    address: {
      street: {
        type: String,
      },

      city: {
        type: String,
      },

      state: {
        type: String,
      },

      country: {
        type: String,
      },

      zipCode: {
        type: String,
      },
    },

    // Profile Image
    profileImage: {
      type: String,
      default: "",
    },

    // Account Status
    isActive: {
      type: Boolean,
      default: true,
    },

    isVerified: {
      type: Boolean,
      default: false,
    },

    // Courses
    enrolledCourses: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Course",
      },
    ],

    createdCourses: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Course",
      },
    ],

    // Notifications
    notifications: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Notification",
      },
    ],

    // Last Login
    lastLogin: {
      type: Date,
      default: Date.now,
    },

    // Reset Password
    resetPasswordToken: {
      type: String,
    },

    resetPasswordExpire: {
      type: Date,
    },

    // Preferences
    language: {
      type: String,
      default: "English",
    },

    theme: {
      type: String,
      enum: ["light", "dark"],
      default: "light",
    },
  },

  {
    timestamps: true,
  }
);


// Virtual Field
userSchema.virtual("fullProfile").get(
  function () {
    return {
      id: this._id,
      name: this.name,
      email: this.email,
      role: this.role,
    };
  }
);

module.exports = mongoose.model(
  "User",
  userSchema
);