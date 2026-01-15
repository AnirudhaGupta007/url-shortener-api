require("dotenv").config();
const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

// Request logging
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});

const connectDB = require("./config/db");
connectDB();

const apiLimiter = require("./middleware/rateLimiter");

app.get("/api", (req, res) => {
  res.json({
    message: "URL Shortener API",
    endpoints: {
      shorten: "POST /api/url/shorten",
      list: "GET /api/url",
      stats: "GET /api/url/stats/:code",
      redirect: "GET /:code",
      delete: "DELETE /api/url/:code",
    },
  });
});

app.use("/api/url", require("./routes/url"));
app.use("/", require("./routes/redirect"));

const errorHandler = require("./middleware/errorHandler");
app.use(errorHandler);

app.get("/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
