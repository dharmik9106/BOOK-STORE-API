import dotenv from "dotenv";
import express from "express";
import connectDB from "./config/db.js";
import HttpError from "./middleware/HttpError.js";
import route from "./route/bookRouter.js";

// Load environment variables
dotenv.config();

// Create Express app
const app = express();

// Port
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());

// Test Route
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Hello from Book Store Server",
  });
});

// Main Routes
app.use("/book", route);

// Handle Unknown Routes
app.use((req, res, next) => {
  next(new HttpError("Request route not found...!", 404));
});

// Error Handling Middleware
app.use((error, req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }

  res.status(error.statusCode || 500).json({
    message: error.message || "Internal Server Error",
  });
});

// Start Server
const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`✅ Server Running on Port ${PORT}`);
    });
  } catch (error) {
    console.log("❌", error.message);
    process.exit(1);
  }
};

startServer();