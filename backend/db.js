const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("../mydb.db", (err) => {
  if (err) {
    console.log("Database connection error:", err);
  } else {
    console.log("✅ Connected to SQLite database!");
  }
});

module.exports = db;

