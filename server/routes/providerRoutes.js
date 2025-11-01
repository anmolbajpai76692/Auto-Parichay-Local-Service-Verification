const express = require("express");
const router = express.Router();
const multer = require("multer");
const Provider = require("../models/Provider");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });

router.post("/add", upload.fields([{ name: "photo" }, { name: "idProof" }]), async (req, res) => {
  try {
    const { name, skill, contact } = req.body;
    const photo = req.files["photo"][0].path;
    const idProof = req.files["idProof"][0].path;

    const provider = new Provider({ name, skill, contact, photo, idProof });
    await provider.save();
    res.status(200).json({ message: "Provider added", provider });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/list", async (req, res) => {
  const providers = await Provider.find({ approved: true });
  res.status(200).json(providers);
});

module.exports = router;
