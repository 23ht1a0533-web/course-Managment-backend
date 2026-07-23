const express = require("express");

const router = express.Router();

const authController = require(
  "../Controllers/authControllere"
);

const authMiddleware = require(
  "../Middleware/authMiddleware"
);

router.post(
  "/register",
  authController.register
);

router.post(
  "/login",
  authController.login
);

router.post(
  "/logout",
  authMiddleware,
  authController.logout
);

router.post(
  "/forgot-password",
  authController.forgotPassword
);

router.put(
  "/reset-password/:id",
  authController.resetPassword
);

router.put(
  "/change-password",
  authMiddleware,
  authController.changePassword
);

router.get(
  "/profile",
  authMiddleware,
  authController.getProfile
);

router.put(
  "/profile",
  authMiddleware,
  authController.updateProfile
);

module.exports = router;