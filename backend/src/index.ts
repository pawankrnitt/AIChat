import express from 'express';
import cors from 'express';
import dotenv from 'dotenv';
import { chatRouter } from './router/chatRouter';
import { prisma } from './config/db';
const corsMiddleware = require('cors');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(corsMiddleware());
app.use(express.json());

app.use('/chat', chatRouter);

app.get('/', (req, res) => {
  res.send('Spur AI Chat Agent Backend is running');
});

app.listen(PORT, async () => {
  console.log(`Server is running on port ${PORT}`);
  try {
    await prisma.$connect();
    console.log('DB connected successfully');
  } catch (error) {
    console.error('Failed to connect to the database:', error);
  }
});
