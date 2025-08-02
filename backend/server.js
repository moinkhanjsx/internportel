const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:3001', 'http://localhost:3002'],
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Existing user endpoint
app.get('/user', (req, res) => {
  res.status(200).json({
    "name": "John Doe",
    "referralCode": "johndoe2025",
    "totalDonations": 1500
  });
});

// New leaderboard endpoint
app.get('/api/leaderboard', (req, res) => {
  res.status(200).json([
    { "name": "Alex Chen", "donations": 2100, "rank": 1 },
    { "name": "John Doe", "donations": 1500, "rank": 2 },
    { "name": "Sam Wilson", "donations": 1200, "rank": 3 },
    { "name": "Taylor Smith", "donations": 800, "rank": 4 }
  ]);
});

app.listen(5000, () => {
  console.log('Backend running on port 5000');
});
