// User roles
const ROLES = {
  ADMIN: "admin",
  TEACHER: "teacher",
  STUDENT: "student",
};

// Course levels
const COURSE_LEVELS = {
  BEGINNER: "beginner",
  INTERMEDIATE: "intermediate",
  ADVANCED: "advanced",
};

// Enrollment status
const ENROLLMENT_STATUS = {
  ACTIVE: "active",
  COMPLETED: "completed",
  CANCELLED: "cancelled",
};

// Assignment status
const ASSIGNMENT_STATUS = {
  DRAFT: "draft",
  PUBLISHED: "published",
  CLOSED: "closed",
};

// Notification types
const NOTIFICATION_TYPES = {
  COURSE: "course",
  ASSIGNMENT: "assignment",
  QUIZ: "quiz",
  ANNOUNCEMENT: "announcement",
};

// Payment status
const PAYMENT_STATUS = {
  PENDING: "pending",
  PAID: "paid",
  FAILED: "failed",
};

// File upload limits
const FILE_LIMITS = {
  MAX_SIZE: 5 * 1024 * 1024,
  ALLOWED_TYPES: [
    "image/jpeg",
    "image/jpg",
    "image/png",
    "application/pdf",
  ],
};

// API messages
const MESSAGES = {
  USER_CREATED: "User created successfully",
  USER_UPDATED: "User updated successfully",
  USER_DELETED: "User deleted successfully",

  COURSE_CREATED: "Course created successfully",
  COURSE_UPDATED: "Course updated successfully",

  LOGIN_SUCCESS: "Login successful",
  REGISTER_SUCCESS: "Registration successful",

  ACCESS_DENIED: "Access denied",
  SERVER_ERROR: "Internal server error",
};

module.exports = {
  ROLES,
  COURSE_LEVELS,
  ENROLLMENT_STATUS,
  ASSIGNMENT_STATUS,
  NOTIFICATION_TYPES,
  PAYMENT_STATUS,
  FILE_LIMITS,
  MESSAGES,
};