const express = require("express");
const router = express.Router();
const Request = require("../models/Request");

// Submit a request
router.post("/submit", async (req, res) => {
  try {
    const newRequest = new Request(req.body);
    await newRequest.save();
    res.status(201).json({ message: "Request submitted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Submission failed", error: err.message });
  }
});

module.exports = router;
