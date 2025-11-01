const express = require("express");
const app = express();
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

// Routes import
const userRoutes = require("./routes/userRoutes");
const providerRoutes = require("./routes/providerRoutes");
const authRoutes = require("./routes/authRoutes");

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);

// Route use
app.use("/api/users", userRoutes);
app.use("/api/providers", providerRoutes);

// MongoDB Atlas connection URI - replace with your actual password
const uri = "mongodb+srv://Anmolbajpai23071002233:Anmol123@cluster0.zkopzzc.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

// DB connection + server start
mongoose.connect(uri)
  .then(() => {
    console.log("✅ MongoDB connected successfully to Cluster0");
    app.listen(process.env.PORT, () => {
      console.log(`✅ Server running at http://localhost:${process.env.PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err);
    process.exit(1);
  });
