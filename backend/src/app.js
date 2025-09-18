const express = require('express');
const cors = require('cors');
const createError = require('http-errors');
const userRoutes = require('./routes/user.routes');
const pollRoutes = require('./routes/poll.routes');
const voteRoutes = require('./routes/vote.routes');

const app = express();
app.use(cors());
app.use(express.json());

// routes
app.use('/api/users', userRoutes);
app.use('/api/polls', pollRoutes);
app.use('/api/votes', voteRoutes);

// health
app.get('/health', (req, res) => res.json({ ok: true }));

// 404
app.use((req, res, next) => {
  next(createError(404, 'Not Found'));
});

// error handler
app.use((err, req, res, next) => {
  const status = err.status || 500;
  const message = err.message || 'Internal Server Error';
  console.error(err);
  res.status(status).json({ error: message });
});

module.exports = app;
