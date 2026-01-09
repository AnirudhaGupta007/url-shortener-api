const express = require("express");
const router = express.Router();
const validUrl = require("valid-url");
const { nanoid } = require("nanoid");
const Url = require("../models/Url");

router.post("/shorten", async (req, res) => {
  const { originalUrl } = req.body;

  if (!originalUrl) {
    return res.status(400).json({ error: "URL is required" });
  }

  if (!validUrl.isUri(originalUrl)) {
    return res.status(400).json({ error: "Invalid URL" });
  }

  try {
    let existing = await Url.findOne({ originalUrl });
    if (existing) return res.json(existing);

    const shortCode = req.body.customCode || nanoid(7);

    const codeExists = await Url.findOne({ shortCode });
    if (codeExists) {
      return res.status(409).json({ error: "Short code already taken" });
    }
    const url = new Url({ originalUrl, shortCode });
    await url.save();

    const baseUrl = process.env.BASE_URL || `${req.protocol}://${req.get("host")}`;
    res.status(201).json({
      ...url.toObject(),
      shortUrl: `${baseUrl}/${url.shortCode}`,
    });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

router.get("/", async (req, res) => {
  try {
    const urls = await Url.find().sort({ createdAt: -1 }).limit(10);
    res.json(urls);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

router.get("/stats/:code", async (req, res) => {
  try {
    const url = await Url.findOne({ shortCode: req.params.code });
    if (!url) return res.status(404).json({ error: "URL not found" });
    res.json({
      originalUrl: url.originalUrl,
      shortCode: url.shortCode,
      clicks: url.clicks,
      createdAt: url.createdAt,
    });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

router.delete("/:code", async (req, res) => {
  try {
    const url = await Url.findOneAndDelete({ shortCode: req.params.code });
    if (!url) return res.status(404).json({ error: "URL not found" });
    res.json({ message: "URL deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
