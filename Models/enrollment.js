const mongoose = require("mongoose");

const enrollmentSchema = new mongoose.Schema(
  {
    // Student Reference
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Course Reference
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course",
      required: true,
    },

    // Enrollment Date
    enrollmentDate: {
      type: Date,
      default: Date.now,
    },

    // Course Progress
    progress: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    // Course Status
    status: {
      type: String,
      enum: [
        "active",
        "completed",
        "cancelled",
        "pending",
      ],
      default: "active",
    },

    // Certificate Status
    certificateIssued: {
      type: Boolean,
      default: false,
    },

    // Certificate ID
    certificateId: {
      type: String,
      default: "",
    },

    // Completion Date
    completionDate: {
      type: Date,
    },

    // Payment Status
    paymentStatus: {
      type: String,
      enum: [
        "pending",
        "paid",
        "failed",
      ],
      default: "pending",
    },

    // Course Fee
    amount: {
      type: Number,
      default: 0,
    },

    // Student Attendance
    attendance: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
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

    // Remarks
    remarks: {
      type: String,
      trim: true,
      maxlength: 500,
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

// Prevent duplicate enrollment
enrollmentSchema.index(
  {
    student: 1,
    course: 1,
  },
  {
    unique: true,
  }
);

// Virtual field
enrollmentSchema.virtual(
  "enrollmentInfo"
).get(function () {
  return {
    id: this._id,
    student: this.student,
    course: this.course,
    progress: this.progress,
    status: this.status,
  };
});

module.exports = mongoose.model(
  "Enrollment",
  enrollmentSchema
);