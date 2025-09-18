require('dotenv').config();
const http = require('http');
const express = require('express');
const { createServer } = http;
const socketio = require('socket.io');
const prisma = require('./prismaClient'); // import Prisma client
const app = require('./app');

const PORT = process.env.PORT || 4000;

const server = createServer(app);
const io = new socketio.Server(server, {
  cors: { origin: '*' }
});

app.set('io', io);

io.on('connection', (socket) => {
  console.log('socket connected', socket.id);
  socket.on('joinPoll', (pollId) => socket.join(`poll:${pollId}`));
  socket.on('leavePoll', (pollId) => socket.leave(`poll:${pollId}`));
});

// Check DB connection before starting server
(async () => {
  try {
    await prisma.$connect();
    console.log("✅ Database connected successfully!");
  } catch (err) {
    console.error("❌ Failed to connect to the database:", err);
    process.exit(1);
  }

  server.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
  });
})();
