const path = require('path');
const fs = require('fs');
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const { env } = require('./config/env');
const apiRoutes = require('./routes/api');

const app = express();
const PORT = env.port;
const MONGODB_URI = env.mongodbUri;

const uploadsDir = path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

app.use(
  cors({
    origin: env.clientOrigins.length > 0 ? env.clientOrigins : true,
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
