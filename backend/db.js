require("dotenv").config();
const mysql = require("mysql2");

const db = mysql.createConnection({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "technova_db"
});

db.connect(err => {
  if (err) {
    console.error("MySQL connection failed:", err.message);
    console.error("Check that MySQL is running and backend/.env has the correct credentials.");
    process.exit(1);
  }
  console.log("MySQL Database Connected Successfully!");
});

module.exports = db;
