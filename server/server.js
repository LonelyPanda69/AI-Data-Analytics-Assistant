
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


// Dataset analysis endpoint
app.post("/api/analyze", (req, res) => {
  const { data } = req.body;

  // Check that dataset exists
  if (!Array.isArray(data) || data.length === 0) {
    return res.status(400).json({
      status: "error",
      message: "Please provide a valid dataset.",
    });
  }

  // Limit the number of records
  if (data.length > 1000) {
    return res.status(400).json({
      status: "error",
      message: "Dataset cannot exceed 1000 records.",
    });
  }

  // Validate dataset records
  const validData = data.every(
    (row) =>
      typeof row.month === "string" &&
      row.month.trim().length > 0 &&
      Number.isFinite(row.sales)
  );

  if (!validData) {
    return res.status(400).json({
      status: "error",
      message: "Dataset contains invalid records.",
    });
  }

  // Calculate dataset statistics
  const totalSales = data.reduce(
    (total, row) => total + row.sales,
    0
  );

  const averageSales = totalSales / data.length;

  const highestSales = Math.max(
    ...data.map((row) => row.sales)
  );

  // Return analysis results
  res.json({
    status: "success",
    message: "Dataset received and analysed successfully.",
    analysis: {
      recordCount: data.length,
      totalSales,
      averageSales,
      highestSales,
    },
  });
});


// Start server
app.listen(PORT, () => {
  console.log(`InsightAI server running on http://localhost:${PORT}`);
});
