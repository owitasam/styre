// server.js
const fs = require("fs");
const path = require("path");
const dotenv = require("dotenv");

const envPath = path.resolve(__dirname, ".env");
const rootEnvPath = path.resolve(__dirname, "../.env");
const loadedEnvPath = fs.existsSync(envPath) ? envPath : rootEnvPath;

dotenv.config({ path: loadedEnvPath });
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const mongoUri = process.env.MONGO_URI;
if (!mongoUri) {
  console.error("Error: MONGO_URI is not defined in your .env file.");
  console.error(
    "Create a .env file in the server folder with: MONGO_URI='your-mongodb-connection-string'",
  );
  process.exit(1);
}

mongoose
  .connect(mongoUri)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => {
    console.error("MongoDB connection error:", err.message || err);
    process.exit(1);
  });

app.get("/", (req, res) => {
  res.send("API working");
});

app.listen(process.env.PORT, () => console.log("Server running"));
