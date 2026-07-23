const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema(
  {
    // Notification Title
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },

    // Notification Message
    message: {
      type: String,
      required: true,
      trim: true,
      maxlength: 500,
    },

    // Receiver
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Sender
    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    // Notification Type
    type: {
      type: String,
      enum: [
        "course",
        "assignment",
        "announcement",
        "enrollment",
        "exam",
        "message",
      ],
      default: "announcement",
    },

    // Priority
    priority: {
      type: String,
      enum: [
        "low",
        "medium",
        "high",
      ],
      default: "medium",
    },

    // Read Status
    isRead: {
      type: Boolean,
      default: false,
    },

    // Archive Status
    isArchived: {
      type: Boolean,
      default: false,
    },

    // Course Reference
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course",
    },

    // Assignment Reference
    assignment: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Assignment",
    },

    // Notification Link
    link: {
      type: String,
      default: "",
    },

    // Expiry Date
    expiresAt: {
      type: Date,
    },

    // Extra Data
    metadata: {
      device: {
        type: String,
      },

      browser: {
        type: String,
      },

      ipAddress: {
        type: String,
      },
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

// Indexes
notificationSchema.index({
  user: 1,
  isRead: 1,
});

// Virtual Field
notificationSchema.virtual(
  "notificationInfo"
).get(function () {
  return {
    id: this._id,
    title: this.title,
    type: this.type,
    status: this.isRead
      ? "Read"
      : "Unread",
  };
});

module.exports = mongoose.model(
  "Notification",
  notificationSchema
);