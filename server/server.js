const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");
const cookieParser = require("cookie-parser");
require("dotenv").config();

const app = express();
const Url = process.env.MONGODB_URI || "mongodb://localhost:27017/MovieMania";
const PORT = process.env.PORT || 8989;
const User = require("./Models/userModel");

const {
  Signup,
  Login,
} = require("./User_Authentication/AuthController/AuthController");

const {
  userVerification,
} = require("./User_Authentication/AuthMiddleware/AuthMiddleware");

const allowedOrigins = [
  "http://localhost:3000",
  process.env.FRONTEND_URL
].filter(Boolean);

app.use(cors({ 
  credentials: true, 
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  }
}));
app.use(bodyParser.json({ limit: "100mb" }));
app.use(bodyParser.urlencoded({ limit: "100mb", extended: true }));

mongoose
  .connect(Url)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("MongoDB connection error:", err.message));

app.use(cookieParser());


app.post("/signup", Signup);
app.post("/login", Login);
app.post("/", userVerification);

// For local development
if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => {
    console.log(`Server is Running on http://localhost:${PORT}`);
  });
}

// Export for Vercel
module.exports = app;
