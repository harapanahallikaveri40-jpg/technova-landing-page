require("dotenv").config();
const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
app.use(cors());
app.use(express.json({ limit: "20kb" }));

app.get("/", (req, res) => {
  res.send("TechNova Backend is Running!");
});

app.post("/api/contact", (req, res) => {
  const { name, email, message } = req.body || {};

  if (
    typeof name !== "string" || typeof email !== "string" || typeof message !== "string" ||
    !name.trim() || !email.trim() || !message.trim() ||
    name.trim().length > 100 || email.trim().length > 150 || message.trim().length > 5000
  ) {
    return res.status(400).json({ success: false, message: "Please enter valid contact details." });
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email.trim())) {
    return res.status(400).json({ success: false, message: "Please enter a valid email address." });
  }

  const sql = "INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)";
  db.query(sql, [name.trim(), email.trim(), message.trim()], (err, result) => {
    if (err) {
      console.error("Insert error:", err.message);
      return res.status(500).json({ success: false, message: "Unable to save your message. Check the database." });
    }
    res.status(201).json({
      success: true,
      message: "Your message has been saved successfully!",
      contactId: result.insertId
    });
  });
});

// Local development endpoint for checking saved enquiries.
app.get("/api/contacts", (req, res) => {
  db.query(
    "SELECT id, name, email, message, created_at FROM contacts ORDER BY created_at DESC",
    (err, rows) => {
      if (err) return res.status(500).json({ success: false, message: "Unable to retrieve messages." });
      res.json(rows);
    }
  );
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
