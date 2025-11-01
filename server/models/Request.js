const mongoose = require("mongoose");

const requestSchema = new mongoose.Schema({
  aadhar: { type: String, required: true },
  serviceType: String,
  location: String,
  description: String,
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Request", requestSchema);
