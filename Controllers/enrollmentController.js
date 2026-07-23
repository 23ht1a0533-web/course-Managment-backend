const Enrollment = require("../Models/enrollment");

// Enroll Student
exports.enrollStudent = async (req, res) => {
  try {
    const { student, course } = req.body;

    const enrollment = await Enrollment.create({
      student,
      course,
    });

    res.status(201).json({
      success: true,
      message: "Student enrolled successfully",
      data: enrollment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Enrollments
exports.getEnrollments = async (req, res) => {
  try {
    const enrollments = await Enrollment.find()
      .populate("student")
      .populate("course");

    res.status(200).json({
      success: true,
      count: enrollments.length,
      data: enrollments,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Enrollment By ID
exports.getEnrollmentById = async (req, res) => {
  try {
    const enrollment = await Enrollment.findById(
      req.params.id
    )
      .populate("student")
      .populate("course");

    if (!enrollment) {
      return res.status(404).json({
        success: false,
        message: "Enrollment not found",
      });
    }

    res.status(200).json({
      success: true,
      data: enrollment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update Enrollment
exports.updateEnrollment = async (req, res) => {
  try {
    const enrollment =
      await Enrollment.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
      );

    if (!enrollment) {
      return res.status(404).json({
        success: false,
        message: "Enrollment not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Enrollment updated successfully",
      data: enrollment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete Enrollment
exports.deleteEnrollment = async (req, res) => {
  try {
    const enrollment =
      await Enrollment.findByIdAndDelete(
        req.params.id
      );

    if (!enrollment) {
      return res.status(404).json({
        success: false,
        message: "Enrollment not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Enrollment deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Complete Course
exports.completeCourse = async (req, res) => {
  try {
    const enrollment = await Enrollment.findById(
      req.params.id
    );

    if (!enrollment) {
      return res.status(404).json({
        success: false,
        message: "Enrollment not found",
      });
    }

    enrollment.status = "completed";
    enrollment.progress = 100;
    enrollment.completionDate = new Date();

    await enrollment.save();

    res.status(200).json({
      success: true,
      message: "Course completed successfully",
      data: enrollment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update Progress
exports.updateProgress = async (req, res) => {
  try {
    const { progress } = req.body;

    const enrollment = await Enrollment.findById(
      req.params.id
    );

    if (!enrollment) {
      return res.status(404).json({
        success: false,
        message: "Enrollment not found",
      });
    }

    enrollment.progress = progress;

    await enrollment.save();

    res.status(200).json({
      success: true,
      message: "Progress updated successfully",
      data: enrollment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Issue Certificate
exports.issueCertificate = async (req, res) => {
  try {
    const enrollment = await Enrollment.findById(
      req.params.id
    );

    if (!enrollment) {
      return res.status(404).json({
        success: false,
        message: "Enrollment not found",
      });
    }

    enrollment.certificateIssued = true;

    await enrollment.save();

    res.status(200).json({
      success: true,
      message: "Certificate issued successfully",
      data: enrollment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};