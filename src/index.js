import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import healthRouter  from './routes/health.js';
import webhookRouter from './routes/webhook.js';

const app  = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use('/', healthRouter);
app.use('/', webhookRouter);

app.use((_req, res) => {
  res.status(404).json({ error: 'Not found' });
});

app.use((err, _req, res, _next) => {
  console.error('Unhandled error:', err.message);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Wish Motors agent running on port ${PORT}`);
});

export default app;
