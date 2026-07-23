const express = require("express");

const router = express.Router();

const assignmentController = require(
  "../Controllers/assignmentController"
);

const authMiddleware = require(
  "../Middleware/authMiddleware"
);

router.post(
  "/",
  authMiddleware,
  assignmentController.createAssignment
);

router.get(
  "/",
  assignmentController.getAssignments
);

router.get(
  "/:id",
  assignmentController.getAssignmentById
);

router.put(
  "/:id",
  authMiddleware,
  assignmentController.updateAssignment
);

router.delete(
  "/:id",
  authMiddleware,
  assignmentController.deleteAssignment
);

router.put(
  "/submit/:id",
  authMiddleware,
  assignmentController.submitAssignment
);

router.put(
  "/grade/:id",
  authMiddleware,
  assignmentController.gradeAssignment
);

router.get(
  "/submitted/:courseId",
  authMiddleware,
  assignmentController.getSubmittedStudents
);

module.exports = router;