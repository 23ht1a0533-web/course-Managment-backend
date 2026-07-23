const express = require("express");

const router = express.Router();

const enrollmentController = require(
  "../Controllers/enrollmentController"
);

const authMiddleware = require(
  "../Middleware/authMiddleware"
);

router.post(
  "/",
  authMiddleware,
  enrollmentController.enrollStudent
);

router.get(
  "/",
  authMiddleware,
  enrollmentController.getEnrollments
);

router.get(
  "/:id",
  authMiddleware,
  enrollmentController.getEnrollmentById
);

router.put(
  "/:id",
  authMiddleware,
  enrollmentController.updateEnrollment
);

router.delete(
  "/:id",
  authMiddleware,
  enrollmentController.deleteEnrollment
);

router.put(
  "/complete/:id",
  authMiddleware,
  enrollmentController.completeCourse
);

router.put(
  "/progress/:id",
  authMiddleware,
  enrollmentController.updateProgress
);

router.put(
  "/certificate/:id",
  authMiddleware,
  enrollmentController.issueCertificate
);

module.exports = router;