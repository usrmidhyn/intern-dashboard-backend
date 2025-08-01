const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 5000;

app.use(cors());

// Helper to read and parse db.json
const getDB = () => {
  const dbPath = path.join(__dirname, 'db.json');
  const rawData = fs.readFileSync(dbPath, 'utf-8');
  return JSON.parse(rawData);
};

// Routes
app.get('/api/intern', (req, res) => {
  const db = getDB();
  res.json(db.intern);
});

app.get('/api/leaderboard', (req, res) => {
  const db = getDB();
  res.json(db.leaderboard);
});

app.get('/', (req, res) => {
  res.send('Intern API is running ✅');
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
