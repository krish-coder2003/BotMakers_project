const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// In-memory storage
let registrations = [];
let enrollments = [];

// Events data
const events = {
  live: [
    { id: 1, name: 'Bengaluru Regionals', status: 'Ongoing', description: 'Episode 14 - Live Now', bracket: true }
  ],
  upcoming: [
    { id: 2, name: 'Event in Mumbai', date: '11/11/25', location: 'BKC', category: 'Robo Race' },
    { id: 3, name: 'Event in Delhi', date: '11/11/25', location: 'BKC', category: 'Line Follower' }
  ],
  past: [
    { id: 4, name: 'Bengaluru Regionals', result: 'Season 1 Complete' },
    { id: 5, name: 'Bengaluru Regionals', result: 'Season 2 Complete' },
    { id: 6, name: 'Bengaluru Regionals', result: 'Season 3 Complete' }
  ]
};

const leaderboard = [
  { rank: 1, name: 'Player Name', score: 508754 },
  { rank: 2, name: 'Player Name', score: 22000 },
  { rank: 3, name: 'Player Name', score: 20030 },
  { rank: 4, name: 'Player Name', score: 19500 },
  { rank: 5, name: 'Player Name', score: 19060 },
  { rank: 6, name: 'Player Name', score: 13865 },
  { rank: 7, name: 'Player Name', score: 10964 },
  { rank: 8, name: 'Player Name', score: 9057 }
];

// API Routes
app.get('/api/events', (req, res) => res.json(events));
app.get('/api/leaderboard', (req, res) => res.json(leaderboard));
app.get('/api/registrations', (req, res) => res.json(registrations));

app.post('/api/register', (req, res) => {
  const { name, email, type } = req.body;
  if (!name || !email) return res.status(400).json({ error: 'Name and email required' });
  const reg = { id: Date.now(), name, email, type, createdAt: new Date() };
  registrations.push(reg);
  res.json({ success: true, registration: reg });
});

app.post('/api/enroll', (req, res) => {
  const { name, location, type } = req.body;
  if (!name) return res.status(400).json({ error: 'Name required' });
  const enrollment = { id: Date.now(), name, location, type, createdAt: new Date() };
  enrollments.push(enrollment);
  res.json({ success: true, enrollment });
});

app.post('/api/event-register', (req, res) => {
  const { name, email, eventId } = req.body;
  if (!name || !email) return res.status(400).json({ error: 'Name and email required' });
  res.json({ success: true, message: `Registered for event ${eventId}` });
});

// Serve React build — must come AFTER API routes
app.use(express.static(path.join(__dirname, '../client/build')));

// Catch-all for React Router — Express 5 compatible syntax
app.get('/{*splat}', (req, res) => {
  res.sendFile(path.join(__dirname, '../client/build', 'index.html'));
});

const PORT = 5000;
app.listen(PORT, () => console.log(`BotLeague server running on port ${PORT}`));
