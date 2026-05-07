const express = require("express");
const cors = require("cors");
const multer = require("multer");
const cloudinary = require("cloudinary").v2;
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.API_KEY,
  api_secret: process.env.API_SECRET,
});

const storage = multer.diskStorage({});

const upload = multer({ storage });

app.get("/", (req, res) => {
  res.send("CloudVault Backend Running 🚀");
});

app.post("/register", (req, res) => {
  const { email, password } = req.body;

  res.json({
    success: true,
    message: "User Registered",
    email,
  });
});

app.post("/login", (req, res) => {
  const { email } = req.body;

  res.json({
    success: true,
    token: "demo-jwt-token",
    email,
  });
});

app.post("/upload", upload.single("file"), async (req, res) => {
  try {
    const result = await cloudinary.uploader.upload(req.file.path);

    res.json({
      success: true,
      fileUrl: result.secure_url,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Upload failed",
    });
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000 🚀");
});