const express = require("express");
const cors = require("cors");
const connectDB = require("./db");

const app = express();

// ✅ Middleware
app.use(cors());
app.use(express.json());

// ✅ Connect Database safely
connectDB();

// ✅ Routes
app.use("/api/orders", require("./orderRoutes"));

// ✅ Test Route
app.get("/", (req, res) => {
  res.send("Foodent API Running...");
});

// ✅ 404 Handler
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// ✅ Global Error Handler (IMPORTANT)
app.use((err, req, res, next) => {
  console.error("Error:", err.message);
  res.status(500).json({ error: "Server Error" });
});

// ✅ Start Server with error handling
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
}).on("error", (err) => {
  if (err.code === "EADDRINUSE") {
    console.log("❌ Port 5000 already in use. Try another port.");
  } else {
    console.log(err);
  }
});