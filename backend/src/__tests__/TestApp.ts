import express from 'express';
import bodyParser from 'body-parser';
import authRouter from '../routes/auth';
import sweetsRouter from '../routes/sweets';

const app = express();

app.use(bodyParser.json());

// ✅ Health-check route for TDD
app.get("/", (req, res) => {
  return res.status(200).json({ message: "OK" });
});

app.use('/api/auth', authRouter);
app.use('/api/sweets', sweetsRouter);

export default app;
