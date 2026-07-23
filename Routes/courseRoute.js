const express = require("express");

const router = express.Router();

const courseController = require(
  "../Controllers/courseController"
);

const authMiddleware = require(
  "../Middleware/authMiddleware"
);

router.post(
  "/",
  authMiddleware,
  courseController.createCourse
);

router.get(
  "/",
  courseController.getCourses
);

router.get(
  "/:id",
  courseController.getCourseById
);

router.put(
  "/:id",
  authMiddleware,
  courseController.updateCourse
);

router.delete(
  "/:id",
  authMiddleware,
  courseController.deleteCourse
);

router.get(
  "/search/course",
  courseController.searchCourse
);

router.put(
  "/publish/:id",
  authMiddleware,
  courseController.publishCourse
);

router.get(
  "/students/:id",
  authMiddleware,
  courseController.getCourseStudents
);

module.exports = router;