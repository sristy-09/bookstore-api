const express = require("express");
const router = express.Router();
const {
  getAllBooks,
  getBookById,
  addNewBook,
  updateBookById,
  deleteBookById,
} = require("../controllers/bookController");
const auth = require("../middlewares/verifyToken");
const checkRole = require("../middlewares/roleCheck");

// /api/books
router
  .route("/")
  .get(auth, checkRole("admin, user, author"), getAllBooks)
  .post(auth, checkRole("author"), addNewBook);

// /api/books/:id
router
  .route("/:id")
  .get(getBookById)
  .put(auth, checkRole("author"), updateBookById)
  .delete(auth, checkRole("author"), deleteBookById);

module.exports = router;
