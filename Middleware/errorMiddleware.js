// Global error handling middleware
module.exports = (err, req, res, next) => {
  try {
    // Log error details
    console.error("Error Name:", err.name);

    console.error("Error Message:", err.message);

    console.error("Stack Trace:", err.stack);

    // Duplicate key error
    if (err.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "Duplicate value entered",
      });
    }

    // Validation error
    if (err.name === "ValidationError") {
      const errors = Object.values(err.errors).map(
        (value) => value.message
      );

      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors,
      });
    }

    // Invalid MongoDB ObjectId
    if (err.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid ID format",
      });
    }

    // JWT error
    if (err.name === "JsonWebTokenError") {
      return res.status(401).json({
        success: false,
        message: "Invalid token",
      });
    }

    // Token expired
    if (err.name === "TokenExpiredError") {
      return res.status(401).json({
        success: false,
        message: "Token expired",
      });
    }

    // Multer file upload error
    if (err.name === "MulterError") {
      return res.status(400).json({
        success: false,
        message: err.message,
      });
    }

    // Default server error
    res.status(err.statusCode || 500).json({
      success: false,
      message:
        err.message || "Internal server error",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message:
        "Something went wrong in error middleware",
    });
  }
};