const asyncHandler = require("express-async-handler"); //used to catch errors in async functions without needing try/catch blocks.
const bcrypt = require("bcryptjs");
const {
  User,
  validateRegisterUser,
  validateLoginUser,
} = require("../models/User");

/**
 * @desc Register New User
 * @route /api/auth/register
 * @method POST
 * @access public
 */

// Flow : validation → check existing user → hash password → save user → generate token → respond
module.exports.registerUser = asyncHandler(async (req, res) => {
  // Validation
  const { error } = validateRegisterUser(req.body);
  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }

  // Check if user exists
  let user = await User.findOne({ email: req.body.email });
  if (user) {
    return res
      .status(400)
      .json({ message: "This user is already registered!" });
  }

  // Hash password
  const salt = await bcrypt.genSalt(10);
  req.body.password = await bcrypt.hash(req.body.password, salt);

  // Create user
  user = new User({
    email: req.body.email,
    username: req.body.username,
    password: req.body.password,
    role: req.body.role,
  });

  // Save to DB
  const registeredUser = await user.save();

  const token = user.generateToken();

  // Create a user object without the password
  const userResponse = registeredUser.toObject(); // Used toObject() which is the proper way to convert a Mongoose document to a plain JavaScript object
  delete userResponse.password; // Used delete userResponse.password to safely remove the password field

  // Send user data + token
  res.status(201).json({ ...userResponse, token });
});

/**
 * @desc Login User
 * @route /api/auth/login
 * @method POST
 * @access public
 */

// Flow:  validation → find user → compare passwords → generate token → respond
module.exports.loginUser = asyncHandler(async (req, res) => {
  // Validation
  const { error } = validateLoginUser(req.body);
  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }

  // Find user
  let user = await User.findOne({ email: req.body.email });
  if (!user) {
    return res.status(400).json({ message: "Invalid Email Or Password!" });
  }

  // Check password
  const isPasswordMatch = await bcrypt.compare(
    req.body.password,
    user.password
  );
  if (!isPasswordMatch) {
    return res.status(400).json({ message: "Invalid Email Or Password!" });
  }

  // Generate token
  const token = user.generateToken();

  // Remove password from response
  const { password, ...others } = user._doc;

  // Return user data (without password) + token
  res.status(200).json({ ...others, token });
});
