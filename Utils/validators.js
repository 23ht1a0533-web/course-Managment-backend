// Validate email address
exports.validateEmail = (email) => {
  const emailRegex =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  return emailRegex.test(email);
};

// Validate password
exports.validatePassword = (password) => {
  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

  return passwordRegex.test(password);
};

// Validate phone number
exports.validatePhone = (phone) => {
  const phoneRegex =
    /^[6-9]\d{9}$/;

  return phoneRegex.test(phone);
};

// Validate user role
exports.validateRole = (role) => {
  const validRoles = [
    "admin",
    "teacher",
    "student",
  ];

  return validRoles.includes(role);
};

// Validate course title
exports.validateCourseTitle = (title) => {
  return (
    title &&
    title.trim().length >= 3
  );
};

// Validate assignment marks
exports.validateMarks = (marks) => {
  return (
    typeof marks === "number" &&
    marks >= 0 &&
    marks <= 100
  );
};

// Validate MongoDB Object ID
exports.validateObjectId = (id) => {
  const objectIdRegex =
    /^[0-9a-fA-F]{24}$/;

  return objectIdRegex.test(id);
};

// Validate file type
exports.validateFileType = (
  fileType
) => {
  const allowedTypes = [
    "image/jpeg",
    "image/jpg",
    "image/png",
    "application/pdf",
  ];

  return allowedTypes.includes(
    fileType
  );
};

// Validate file size
exports.validateFileSize = (
  size
) => {
  const maxSize =
    5 * 1024 * 1024;

  return size <= maxSize;
};

// Export all validators
module.exports = {
  validateEmail:
    exports.validateEmail,
  validatePassword:
    exports.validatePassword,
  validatePhone:
    exports.validatePhone,
  validateRole:
    exports.validateRole,
  validateCourseTitle:
    exports.validateCourseTitle,
  validateMarks:
    exports.validateMarks,
  validateObjectId:
    exports.validateObjectId,
  validateFileType:
    exports.validateFileType,
  validateFileSize:
    exports.validateFileSize,
};