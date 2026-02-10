const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

const db = new sqlite3.Database("database.db");

// Create table
db.run(`
CREATE TABLE IF NOT EXISTS classes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  course TEXT,
  school TEXT,
  days TEXT,
  time TEXT,
  credits INTEGER,
  email TEXT,
  studentStatus TEXT,
  workStatus TEXT
)
`);

// Add class
app.post("/api/classes", (req, res) => {
  const c = req.body;
    if (!c.course || !c.email) {
      return res.status(400).send("Missing fields");
    }
  db.run(
    `INSERT INTO classes 
    (course, school, days, time, credits, email, studentStatus, workStatus)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      c.course,
      c.school,
      c.days,
      c.time,
      c.credits,
      c.email,
      c.studentStatus,
      c.workStatus
    ],
    function () {
      res.json({ id: this.lastID });
    },
  )
});



// Get all classes
app.get("/api/classes", (req, res) => {
  db.all("SELECT * FROM classes", (err, rows) => {
    res.json(rows);
  });
});

app.listen(3000, () =>
  console.log("Server running on http://localhost:3000")
);
