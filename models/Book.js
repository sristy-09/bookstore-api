const mongoose = require("mongoose");
const Joi = require("joi");

const BookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
      maxlength: 250,
    },
    author: {
      // Relation between Authors and Books | every book has an author
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "User",
    },
    description: {
      type: String,
      required: true,
      trim: true,
      minlength: 5,
    },
    category: {
      type: String,
      required: [true, "Please enter Product Category"],
    },
    no_of_pages: {
      type: Number,
      required: true,
      trim: true,
    },
  },
  { timestamps: true }
);

const Book = mongoose.model("Book", BookSchema);

function validateCreateBook(obj) {
  return Joi.object({
    title: Joi.string().trim().min(3).max(250).required(),
    author: Joi.string().required(),
    description: Joi.string().trim().min(5).required(),
    category: Joi.string().required(),
    no_of_pages: Joi.Number().trim().required(),
  }).validate(obj);
}

function validateUpdateBook(obj) {
  return Joi.object({
    title: Joi.string().trim().min(3).max(250),
    author: Joi.string(),
    description: Joi.string().trim().min(5),
    category: Joi.string().required(),
    no_of_pages: Joi.Number().trim().required(),
  }).validate(obj);
}

module.exports = { Book, validateCreateBook, validateUpdateBook };
