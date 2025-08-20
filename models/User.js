const mongoose = require("mongoose"); // Lets us interact with MongoDB (the database)
const Joi = require("joi"); // Validates user input (like checking if emails are valid)
const jwt = require("jsonwebtoken"); // Creates secure tokens for user sessions
const passwordComplexity = require("joi-password-complexity"); //Adds password strength checks

const UserSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      trim: true,
      minlength: 5,
      maxlength: 100,
      unique: true,
    },
    username: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 200,
    },
    password: {
      type: String,
      required: true,
      trim: true,
      minlength: 8,
    },
    role: {
      type: String,
      enum: ["admin", "user", "author"],
      default: "user",
    },
  },
  { timestamps: true } // createdAt | updatedAt
);

// When a user logs in, this creates a secure token (like a digital ID card)
UserSchema.methods.generateToken = function () {
  return jwt.sign(
    { id: this._id, isAdmin: this.isAdmin },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN }
  );
};

const User = mongoose.model("User", UserSchema);

// checks that email, username, and password meet the requirements when registering
function validateRegisterUser(obj) {
  return Joi.object({
    email: Joi.string().trim().min(5).max(100).email().required(),
    username: Joi.string().trim().min(2).max(200).required(),
    password: passwordComplexity().required(),
    role: Joi.string(),
  }).validate(obj);
}

// checks email and password for logging in
function validateLoginUser(obj) {
  return Joi.object({
    email: Joi.string().trim().min(5).max(100).email().required(),
    password: Joi.string().trim().min(6).required(),
    role: Joi.string(),
  }).validate(obj);
}

// allows updating email, username, or password, but each is optional
function validateUpdateUser(obj) {
  return Joi.object({
    email: Joi.string().trim().min(5).max(100).email(),
    username: Joi.string().trim().min(2).max(200),
    password: joiPasswordComplexity(),
  }).validate(obj);
}

module.exports = {
  User,
  validateRegisterUser,
  validateLoginUser,
  validateUpdateUser,
};
