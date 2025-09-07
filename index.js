const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const bodyParser = require("body-parser");

const app = express();
const port = 3000;

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Database connection
const db = new sqlite3.Database("./laptops.db", (err) => {
  if (err) console.error(err.message);
  console.log("Connected to SQLite database.");
});

// Create table with 5 columns
db.run(`CREATE TABLE IF NOT EXISTS laptops (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    brand TEXT,
    model TEXT,
    processor TEXT,
    ram TEXT,
    price REAL
)`);

// Routes
app.get("/", (req, res) => {
  res.send("Laptop Inventory App is running!");
});

// Add laptop
app.post("/add", (req, res) => {
  const { brand, model, processor, ram, price } = req.body;
  db.run(
    `INSERT INTO laptops (brand, model, processor, ram, price) VALUES (?, ?, ?, ?, ?)`,
    [brand, model, processor, ram, price],
    function (err) {
      if (err) return res.status(500).send(err.message);
      res.send(`Laptop added with ID: ${this.lastID}`);
    }
  );
});

// View all laptops
app.get("/laptops", (req, res) => {
  db.all("SELECT * FROM laptops", [], (err, rows) => {
    if (err) return res.status(500).send(err.message);
    res.json(rows);
  });
});

// Start server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
