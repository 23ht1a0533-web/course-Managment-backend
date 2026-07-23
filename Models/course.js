const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema(
  {
    // Course Title
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },

    // Course Description
    description: {
      type: String,
      required: true,
      trim: true,
    },

    // Instructor
    instructor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Course Category
    category: {
      type: String,
      default: "General",
    },

    // Course Duration
    duration: {
      type: String,
      default: "0 Hours",
    },

    // Course Price
    price: {
      type: Number,
      default: 0,
      min: 0,
    },

    // Course Level
    level: {
      type: String,
      enum: [
        "beginner",
        "intermediate",
        "advanced",
      ],
      default: "beginner",
    },

    // Language
    language: {
      type: String,
      default: "English",
    },

    // Thumbnail
    thumbnail: {
      type: String,
      default: "",
    },

    // Course Status
    isPublished: {
      type: Boolean,
      default: false,
    },

    // Students Count
    studentsCount: {
      type: Number,
      default: 0,
    },

    // Maximum Students
    maxStudents: {
      type: Number,
      default: 100,
    },

    // Rating
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },

    // Number of Reviews
    reviewsCount: {
      type: Number,
      default: 0,
    },

    // Course Tags
    tags: [
      {
        type: String,
      },
    ],

    // Assignments
    assignments: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Assignment",
      },
    ],

    // Enrolled Students
    enrolledStudents: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],

    // Start Date
    startDate: {
      type: Date,
    },

    // End Date
    endDate: {
      type: Date,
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

// Create index
courseSchema.index({
  title: "text",
  description: "text",
});

// Virtual field
courseSchema.virtual("courseInfo").get(
  function () {
    return {
      id: this._id,
      title: this.title,
      instructor: this.instructor,
      price: this.price,
      rating: this.rating,
    };
  }
);

module.exports = mongoose.model(
  "Course",
  courseSchema
);