import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import authRoutes from './src/routes/auth.js';
import communityRoutes from './src/routes/communities.js';
import channelRoutes from './src/routes/channels.js';
import messageRoutes from './src/routes/messages.js';
import resourceRoutes from './src/routes/resources.js';
import analyticsRoutes from './src/routes/analytics.js';
import { connectDB } from './src/config/db.js';

dotenv.config();
const app = express();
const server = http.createServer(app);

const CORS_ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:5173';
const io = new Server(server, {
  cors: { origin: CORS_ORIGIN, methods: ['GET','POST'] }
});

app.use(cors({ origin: CORS_ORIGIN, credentials: true }));
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/communities', communityRoutes);
app.use('/api/channels', channelRoutes);
app.use('/api/messages', messageRoutes);
app.use('/api/resources', resourceRoutes);
app.use('/api/analytics', analyticsRoutes);

// Socket.io
io.on('connection', (socket) => {
  // Join a channel room
  socket.on('join', ({ channelId }) => {
    socket.join(`channel:${channelId}`);
  });

  // Incoming chat message -> broadcast to channel room
  socket.on('message', (payload) => {
    const { channelId, message } = payload || {};
    if (channelId && message) {
      io.to(`channel:${channelId}`).emit('message', payload);
    }
  });

  socket.on('disconnect', () => {});
});

const PORT = process.env.PORT || 5000;
connectDB().then(() => {
  server.listen(PORT, () => console.log(`Server running on :${PORT}`));
}).catch(err => {
  console.error('DB connection error:', err);
  process.exit(1);
});
