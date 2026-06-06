// 1. Express Application Setup
const express = require("express");
const cookieParser = require("cookie-parser");
const multer = require("multer");

const app = express();
const PORT = 5000;

//Middleware
app.use(cookieParser());
app.use(express.json());

//Custom Middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

//2. Express Routing & Responses
app.get("/", (req, res) => {
  res.send("Server Running Successfully");
});

app.get("/welcome", (req, res) => {
  res.send("Welcome to Express Learning");
});

app.get("/student", (req, res) => {
  res.json({
    name: "John",
    course: "MERN Stack",
    batch: 13,
  });
});

// 3. Working With Request

app.get("/search", (req, res) => {
  res.json(req.query);
});

// 4. POST Request Handling
// Simple POST Request
app.post("/register", (req, res) => {
  res.json({
    submittedData: req.body,
  });
});

// POST Request With URL Query
app.post("/product", (req, res) => {
  res.json({
    productID: req.query.id,
  });
});

// POST Request With Header Properties
app.post("/login", (req, res) => {
  const username = req.headers.username;
  const password = req.headers.password;

  res.json({
    username,
    password,
  });
});

// Cookies
// Set Cookies
app.get("/set-cookie", (req, res) => {
  res.cookie("user", "Monib");
  res.send("Cookie Set");
});

//Read Cookie
app.get("/get-cookie", (req, res) => {
  res.json(req.cookies);
});

// File Upload
const upload = multer({ dest: "uploads/" });

app.post("/upload", upload.single("file"), (req, res) => {
  res.json({
    message: "File uploaded successfully",
    file: req.file,
  });
});

// Server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
