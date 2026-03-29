const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./database/edusmart.db", (err) => {
  if (err) {
    console.error("Database connection error:", err.message);
  } else {
    console.log("Connected to EduSmart SQLite database");
  }
});

db.run(`
CREATE TABLE IF NOT EXISTS teachers (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 name TEXT,
 email TEXT UNIQUE,
 username TEXT UNIQUE,
 password TEXT
)
`);

db.run(`
CREATE TABLE IF NOT EXISTS students (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 name TEXT,
 email TEXT UNIQUE,
 password TEXT,
 department TEXT,
 year INTEGER
)
`);

module.exports = db;