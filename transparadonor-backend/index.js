import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { v4 as uuidv4 } from "uuid";

dotenv.config();
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Temporary data store
let donations = [];

// Root route
app.get("/", (req, res) => {
  res.send("TransparaDonor backend is running ✅");
});

// Get all donations
app.get("/api/donations", (req, res) => {
  res.json(donations);
});

// Add a donation
app.post("/api/donations", (req, res) => {
  const { name, amount, message } = req.body;

  if (!name || !amount) {
    return res.status(400).json({ error: "Name and amount are required." });
  }

  const newDonation = {
    id: uuidv4(),
    name,
    amount,
    message,
    date: new Date().toISOString(),
  };

  donations.push(newDonation);
  res.status(201).json(newDonation);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
