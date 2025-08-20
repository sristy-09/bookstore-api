const {
  Book,
  validateCreateBook,
  validateUpdateBook,
} = require("../models/Book");
const asyncHandler = require("express-async-handler");
const { default: APIFunctionality } = require("../utils/apiFunctionality");

/**
 * @desc Get All Books
 * @route /api/books
 * @method GET
 * @access public
 */
const getAllBooks = async (req, res) => {
  try {
    const apiFunctionality = new APIFunctionality(
      Book.find(),
      req.query
    ).search();

    const books = await apiFunctionality.query;

    res.status(200).json(books);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Something went wrong!" });
  }
};

/**
 * @desc Get Book By ID
 * @route /api/books/:id
 * @method GET
 * @access public
 */
const getBookById = asyncHandler(async (req, res) => {
  const book = await Book.findById(req.params.id).populate("author");
  if (book) {
    res.status(200).json(book);
  } else {
    res
      .status(404)
      .json({ message: `Book with ID ${req.params.id} not found!` });
  }
});

/**
 * @desc Add New Book
 * @route /api/books
 * @method POST
 * @access private (only author)
 */
const addNewBook = asyncHandler(async (req, res) => {
  const { error } = validateCreateBook(req.body);

  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }

  const book = new Book({
    title: req.body.title,
    author: req.body.author,
    description: req.body.description,
    price: req.body.price,
    cover: req.body.cover,
  });
  const savedBook = await book.save();
  res.status(201).json(savedBook);
});

/**
 * @desc Update Book By ID
 * @route /api/books/:id
 * @method PUT
 * @access private (only author)
 */
const updateBookById = asyncHandler(async (req, res) => {
  const { error } = validateUpdateBook(req.body);

  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }

  const updatedBook = await Book.findByIdAndUpdate(
    req.params.id,
    {
      $set: {
        title: req.body.title,
        author: req.body.author,
        description: req.body.description,
        no_of_pages: req.body.no_of_pages,
      },
    },
    { new: true }
  );
  res.status(200).json(updatedBook);
});

/**
 * @desc Delete Book By ID
 * @route /api/books/:id
 * @method DELETE
 * @access private (only author)
 */
const deleteBookById = () =>
  asyncHandler(async (req, res) => {
    const findBook = await Book.findById(req.params.id);
    if (findBook) {
      await Book.findByIdAndDelete(req.params.id);
      return res.status(200).json({ message: "Book has been deleted." });
    } else {
      return res.status(404).json({ message: "Book not found!" });
    }
  });

module.exports = {
  getAllBooks,
  getBookById,
  addNewBook,
  updateBookById,
  deleteBookById,
};
