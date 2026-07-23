const mongoose = require("mongoose");

const assignmentSchema = new mongoose.Schema(
  {
    // Assignment Title
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },

    // Assignment Description
    description: {
      type: String,
      required: true,
      trim: true,
    },

    // Assignment Instructions
    instructions: {
      type: String,
      default: "",
    },

    // Related Course
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course",
      required: true,
    },

    // Teacher
    instructor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Due Date
    dueDate: {
      type: Date,
      required: true,
    },

    // Submission Date
    submissionDate: {
      type: Date,
    },

    // Maximum Marks
    totalMarks: {
      type: Number,
      default: 100,
      min: 0,
    },

    // Obtained Marks
    marks: {
      type: Number,
      default: 0,
      min: 0,
    },

    // Assignment Status
    status: {
      type: String,
      enum: [
        "pending",
        "submitted",
        "graded",
        "late",
      ],
      default: "pending",
    },

    // Submission Status
    submissionStatus: {
      type: String,
      enum: [
        "pending",
        "submitted",
      ],
      default: "pending",
    },

    // File Upload
    attachment: {
      type: String,
      default: "",
    },

    // Student
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    // Grade
    grade: {
      type: String,
      enum: [
        "A",
        "B",
        "C",
        "D",
        "F",
      ],
    },

    // Feedback
    feedback: {
      type: String,
      maxlength: 500,
    },

    // Attempts
    attempts: {
      type: Number,
      default: 0,
    },

    // Published Status
    isPublished: {
      type: Boolean,
      default: false,
    },

    // Active Status
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

// Index
assignmentSchema.index({
  title: "text",
  description: "text",
});

// Virtual Field
assignmentSchema.virtual(
  "assignmentInfo"
).get(function () {
  return {
    id: this._id,
    title: this.title,
    course: this.course,
    totalMarks: this.totalMarks,
    status: this.status,
  };
});

module.exports = mongoose.model(
  "Assignment",
  assignmentSchema
);