const Assignment = require("../Models/assignment");
const Enrollment = require("../Models/enrollment");

// Create Assignment
exports.createAssignment = async (req, res) => {
  try {
    const assignment = await Assignment.create(
      req.body
    );

    res.status(201).json({
      success: true,
      message: "Assignment created successfully",
      data: assignment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Assignments
exports.getAssignments = async (req, res) => {
  try {
    const assignments =
      await Assignment.find().populate(
        "course"
      );

    res.status(200).json({
      success: true,
      count: assignments.length,
      data: assignments,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Assignment By ID
exports.getAssignmentById = async (
  req,
  res
) => {
  try {
    const assignment =
      await Assignment.findById(
        req.params.id
      ).populate("course");

    if (!assignment) {
      return res.status(404).json({
        success: false,
        message: "Assignment not found",
      });
    }

    res.status(200).json({
      success: true,
      data: assignment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update Assignment
exports.updateAssignment = async (
  req,
  res
) => {
  try {
    const assignment =
      await Assignment.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
        }
      );

    if (!assignment) {
      return res.status(404).json({
        success: false,
        message: "Assignment not found",
      });
    }

    res.status(200).json({
      success: true,
      message:
        "Assignment updated successfully",
      data: assignment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete Assignment
exports.deleteAssignment = async (
  req,
  res
) => {
  try {
    const assignment =
      await Assignment.findByIdAndDelete(
        req.params.id
      );

    if (!assignment) {
      return res.status(404).json({
        success: false,
        message: "Assignment not found",
      });
    }

    res.status(200).json({
      success: true,
      message:
        "Assignment deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Submit Assignment
exports.submitAssignment = async (
  req,
  res
) => {
  try {
    const assignment =
      await Assignment.findById(
        req.params.id
      );

    if (!assignment) {
      return res.status(404).json({
        success: false,
        message: "Assignment not found",
      });
    }

    assignment.submissionStatus =
      "submitted";

    assignment.submissionDate =
      new Date();

    await assignment.save();

    res.status(200).json({
      success: true,
      message:
        "Assignment submitted successfully",
      data: assignment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Grade Assignment
exports.gradeAssignment = async (
  req,
  res
) => {
  try {
    const { marks } = req.body;

    const assignment =
      await Assignment.findById(
        req.params.id
      );

    if (!assignment) {
      return res.status(404).json({
        success: false,
        message: "Assignment not found",
      });
    }

    assignment.marks = marks;
    assignment.status = "graded";

    await assignment.save();

    res.status(200).json({
      success: true,
      message:
        "Assignment graded successfully",
      data: assignment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Submitted Students
exports.getSubmittedStudents =
  async (req, res) => {
    try {
      const students =
        await Enrollment.find({
          course: req.params.courseId,
        }).populate("student");

      res.status(200).json({
        success: true,
        count: students.length,
        data: students,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  };