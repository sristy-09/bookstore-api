const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./config/db");

//Connect to MongoDB
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/books", require("./routes/book"));
app.use("/api/auth", require("./routes/auth"));
app.use("/api/users", require("./routes/user"));

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Something went wrong!" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, (req, res) => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
