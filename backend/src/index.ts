import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';

import authRouter from './routes/auth';
import sweetsRouter from './routes/sweets';

dotenv.config();

const app = express();

/**
 * ✅ CORS CONFIGURATION
 * Allow frontend (Vite runs on 5173)
 */
app.use(
  cors({
    origin: 'http://localhost:3002',
    credentials: true,
  })
);

/**
 * ✅ BODY PARSER
 */
app.use(express.json());

/**
 * ✅ ROUTES
 */
app.use('/api/auth', authRouter);
app.use('/api/sweets', sweetsRouter);

/**
 * ✅ HEALTH CHECK
 */
app.get('/', (req, res) => {
  res.json({ ok: true, service: 'Sweet Shop API' });
});

/**
 * ✅ SERVER START
 */
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
