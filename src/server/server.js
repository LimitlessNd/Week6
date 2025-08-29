const express = require('express');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');

const app = express();

app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:4200", // Angular frontend
    methods: ["GET", "POST"]
  }
});

// Handle socket connections
io.on('connection', (socket) => {
  console.log(' User connected:', socket.id);

  socket.on('chatMessage', (msg) => {
    console.log(' Message received:', msg);
    io.emit('chatMessage', msg); // Sends to all users 
  });

  socket.on('disconnect', () => {
    console.log(' User disconnected:', socket.id);
  });
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(` Socket.IO server running on http://localhost:${PORT}`);
});
