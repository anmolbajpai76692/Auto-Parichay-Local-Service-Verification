const mongoose = require("mongoose");

const providerSchema = new mongoose.Schema({
  name: String,
  skill: String,
  contact: String,
  photo: String,
  idProof: String,
  approved: { type: Boolean, default: false }
});

module.exports = mongoose.model("Provider", providerSchema);