import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
// import booksRouter from './routes/books.js';
import authRouter from './routes/auth.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware - CORS MUST come before routes
app.use(
  cors({
    origin: 'http://localhost:5173', // Vite's default port
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.get('/api', (_req: Request, res: Response) => {
  res.json({ message: 'Welcome to Book Tracker API' });
});

// app.use('/api/books', booksRouter);
app.use('/api/auth', authRouter);

// Error handling middleware
app.use((err: Error, _req: Request, res: Response) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// 404 handler
app.use((_req: Request, res: Response) => {
  res.status(404).json({ error: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`API available at http://localhost:${PORT}/api`);
});
