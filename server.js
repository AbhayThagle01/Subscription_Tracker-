const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

let subs = [];
let nextId = 1;

// Serve frontend
app.use(express.static(path.join(__dirname, 'public')));

// GET all subscriptions
app.get('/api/subscriptions', (req, res) => {
  res.json(subs);
});

// POST new subscription
app.post('/api/subscriptions', (req, res) => {
  const { name, cost, cycle, nextRenewal } = req.body;
  if (!name || !cost || !cycle || !nextRenewal) {
    return res.status(400).json({ error: 'All fields required' });
  }
  const sub = { id: nextId++, name, cost: parseFloat(cost), cycle, nextRenewal, active: true };
  subs.push(sub);
  res.status(201).json(sub);
});

// PATCH toggle active/paused
app.patch('/api/subscriptions/:id/toggle', (req, res) => {
  const sub = subs.find(s => s.id === parseInt(req.params.id));
  if (!sub) return res.status(404).json({ error: 'Not found' });
  sub.active = !sub.active;
  res.json(sub);
});

// DELETE subscription
app.delete('/api/subscriptions/:id', (req, res) => {
  subs = subs.filter(s => s.id !== parseInt(req.params.id));
  res.json({ ok: true });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
