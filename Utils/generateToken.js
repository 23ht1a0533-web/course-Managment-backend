const jwt = require("jsonwebtoken");

// Generate JWT token
const generateToken = (
  id,
  role = "student"
) => {
  try {
    const token = jwt.sign(
      {
        id: id,
        role: role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
        issuer: "Course Management System",
      }
    );

    return token;
  } catch (error) {
    throw new Error(
      "Token generation failed"
    );
  }
};

// Verify token
const verifyToken = (token) => {
  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    return {
      success: true,
      data: decoded,
    };
  } catch (error) {
    return {
      success: false,
      message: error.message,
    };
  }
};

// Decode token
const decodeToken = (token) => {
  try {
    return jwt.decode(token);
  } catch (error) {
    return null;
  }
};

// Generate admin token
const generateAdminToken = (id) => {
  return generateToken(
    id,
    "admin"
  );
};

// Generate teacher token
const generateTeacherToken = (id) => {
  return generateToken(
    id,
    "teacher"
  );
};

// Generate student token
const generateStudentToken = (id) => {
  return generateToken(
    id,
    "student"
  );
};

// Export all functions
module.exports = {
  generateToken,
  verifyToken,
  decodeToken,
  generateAdminToken,
  generateTeacherToken,
  generateStudentToken,
};