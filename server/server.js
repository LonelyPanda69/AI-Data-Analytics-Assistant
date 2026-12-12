
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Homepage route
app.get("/", (req, res) => {
  res.send("InsightAI backend is running!");
});

// API health check
app.get("/api/health", (req, res) => {
  res.json({
    status: "success",
    message: "InsightAI API is working correctly",
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`InsightAI server running on http://localhost:${PORT}`);
});
