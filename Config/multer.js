const multer = require("multer");
const path = require("path");

// Storage configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "./uploads");
  },

  filename: (req, file, cb) => {
    const uniqueName =
      Date.now() +
      "-" +
      Math.round(Math.random() * 1e9);

    cb(
      null,
      uniqueName +
        path.extname(file.originalname)
    );
  },
});

// File filter
const fileFilter = (req, file, cb) => {
  const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/jpg",
    "application/pdf",
  ];

  if (
    allowedTypes.includes(file.mimetype)
  ) {
    cb(null, true);
  } else {
    cb(
      new Error(
        "Only JPG, PNG and PDF files are allowed"
      ),
      false
    );
  }
};

// Upload configuration
const upload = multer({
  storage: storage,

  fileFilter: fileFilter,

  limits: {
    fileSize: 5 * 1024 * 1024,
  },
});

// Single file upload
exports.uploadSingle =
  upload.single("file");

// Multiple files upload
exports.uploadMultiple =
  upload.array("files", 10);

// Profile image upload
exports.uploadProfile =
  upload.single("profileImage");

// Course thumbnail upload
exports.uploadCourse =
  upload.single("thumbnail");

// Assignment file upload
exports.uploadAssignment =
  upload.single("assignmentFile");

// Error handling middleware
exports.handleUploadError = (
  err,
  req,
  res,
  next
) => {
  if (
    err instanceof multer.MulterError
  ) {
    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }

  if (err) {
    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }

  next();
};

module.exports = upload;
