import dotenv from 'dotenv';
dotenv.config();
import { pool } from './config/db.js';
import app from 'express';
import authRoutes from './modules/auth/routes.js';

const server = app();

process.on('SIGTERM', async () => {
  await pool.end();
  process.exit(0);
});

server.get('/', (req, res) => {
  res.send('Hello World');
});

server.use('/auth', authRoutes);

server.listen(process.env.PORT, async () => {
  try {
    const client = await pool.connect();
    console.log('Connected to the database');
    console.log(`Server is running on port ${process.env.PORT}`);
  } catch (e) {
    console.error(e);
    process.exit(1);
  }
});
