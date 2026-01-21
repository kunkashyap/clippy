import express from "express";
import cors from "cors";
import fs from "fs";
import { v4 as uuidv4 } from "uuid";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const DATA_FILE = "./data/donations.json";

// Get all donations (simulated blockchain ledger)
app.get("/api/donations", (req, res) => {
  const data = JSON.parse(fs.readFileSync(DATA_FILE));
  res.json(data);
});

// Add a new donation (recorded transaction)
app.post("/api/donate", (req, res) => {
  const { donorName, amount, cause } = req.body;
  if (!donorName || !amount || !cause)
    return res.status(400).json({ message: "Missing fields" });

  const newDonation = {
    id: uuidv4(),
    donorName,
    amount,
    cause,
    timestamp: new Date().toISOString(),
    txHash: "0x" + Math.random().toString(16).slice(2, 10),
  };

  const data = JSON.parse(fs.readFileSync(DATA_FILE));
  data.push(newDonation);
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));

  res.status(201).json(newDonation);
});

// Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Backend running on port ${PORT}`));
