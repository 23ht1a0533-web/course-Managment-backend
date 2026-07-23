const express = require("express");

const router = express.Router();

const userController = require(
  "../Controllers/userController"
);

const authMiddleware = require(
  "../Middleware/authMiddleware"
);

const adminMiddleware = require(
  "../Middleware/adminMiddleware"
);

router.post(
  "/",
  authMiddleware,
  adminMiddleware,
  userController.createUser
);

router.get(
  "/",
  authMiddleware,
  userController.getUsers
);

router.get(
  "/role/:role",
  authMiddleware,
  userController.getUsersByRole
);

router.get(
  "/search",
  authMiddleware,
  userController.searchUser
);

router.get(
  "/:id",
  authMiddleware,
  userController.getUserById
);

router.put(
  "/:id",
  authMiddleware,
  userController.updateUser
);

router.delete(
  "/:id",
  authMiddleware,
  adminMiddleware,
  userController.deleteUser
);

router.put(
  "/block/:id",
  authMiddleware,
  adminMiddleware,
  userController.blockUser
);

module.exports = router;