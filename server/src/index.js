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
try {
  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
  }
} catch (err) {
  console.warn('Uploads directory not writable (serverless/read-only environment):', err.message);
}

const corsOptions = {
  origin(origin, callback) {
    if (!origin) return callback(null, true);
    const normalized = origin.replace(/\/+$/, '');
    if (env.clientOrigins.includes('*') || env.clientOrigins.includes(normalized)) {
      return callback(null, true);
    }
    if (
      env.nodeEnv !== 'production' &&
      /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(normalized)
    ) {
      return callback(null, true);
    }
    return callback(null, false);
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'x-admin-token'],
};

app.use(cors(corsOptions));
app.options('/{*splat}', cors(corsOptions));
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
