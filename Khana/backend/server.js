import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

// Import Routes
import authRoutes from './routes/authRoutes.js';
import outletRoutes from './routes/outletRoutes.js';
import orderRoutes from './routes/orderRoutes.js';

dotenv.config();

const app = express();
const server = http.createServer(app);

// Setup Socket.io
const io = new Server(server, {
  cors: {
    origin: '*', // Allow all origins for simplicity in campus dev environment
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
  },
});

// Database Connection
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/uni-cafes';
mongoose
  .connect(MONGO_URI)
  .then(() => console.log('MongoDB Connected successfully.'))
  .catch((err) => console.error('MongoDB Connection Error:', err));

// Middlewares
app.use(cors());
app.use(express.json());

// Attach socket io instance to all requests
app.use((req, res, next) => {
  req.io = io;
  next();
});

// Bind API Routes
app.use('/api/auth', authRoutes);
app.use('/api/outlets', outletRoutes);
app.use('/api/orders', orderRoutes);

// Base Route
app.get('/', (req, res) => {
  res.send('Uni Cafes MERN Backend is running successfully!');
});

// Socket.io Connection Logic
io.on('connection', (socket) => {
  console.log(`[Socket] New client connected: ${socket.id}`);

  // Students can subscribe to order state streams
  socket.on('track-order', (orderId) => {
    socket.join(`order-${orderId}`);
    console.log(`[Socket] Client ${socket.id} joined tracking room: order-${orderId}`);
  });

  socket.on('disconnect', () => {
    console.log(`[Socket] Client disconnected: ${socket.id}`);
  });
});

const PORT = process.env.PORT || 5050;
server.listen(PORT, () => {
  console.log(`=================================================`);
  console.log(`  Uni Cafes Backend Server is running on port ${PORT}`);
  console.log(`  Socket.io server listening for connections     `);
  console.log(`=================================================`);
});
