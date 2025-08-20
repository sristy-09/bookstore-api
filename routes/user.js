const express = require("express");
const {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
} = require("../controllers/userController");
const auth = require("../middlewares/verifyToken");
const checkRole = require("../middlewares/roleCheck");
const router = express.Router();

// /api/users
router.get("/", auth, checkRole("admin"), getAllUsers);

// /api/users/:id
router
  .route("/:id")
  .get(auth, checkRole("admin, user"), getUserById)
  .put(auth, checkRole("user"), updateUser)
  .delete(auth, checkRole("admin, user"), deleteUser);

module.exports = router;
