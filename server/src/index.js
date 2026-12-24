require('dotenv').config();
const path = require('path');
const fs = require('fs');
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const apiRoutes = require('./routes/api');

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/kroda_infotech';

const uploadsDir = path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN ? [process.env.CLIENT_ORIGIN, 'http://localhost:5173', 'http://localhost:5174'] : true,
    credentials: true,
  })
);
app.use(express.json({ limit: '10mb' }));
app.use('/uploads', express.static(uploadsDir));

app.use('/api', apiRoutes);

app.get('/', (_req, res) => {
  res.json({
    name: 'Kroda Infotech Services Pvt. Ltd. API',
    status: 'running',
    health: '/api/health',
  });
});

async function startServer() {
  try {
    await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 3000 });
    console.log(`Connected to MongoDB at ${MONGODB_URI}`);
  } catch (err) {
    console.warn('MongoDB not reachable locally; API running with in-memory fallback:', err.message);
  }

  app.listen(PORT, () => {
    console.log(`Kroda Infotech Express server listening on http://localhost:${PORT}`);
  });
}

startServer();
