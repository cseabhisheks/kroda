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

app.disable('x-powered-by');
app.set('trust proxy', 1);

function sanitizeValue(value) {
  if (Array.isArray(value)) {
    return value.map(sanitizeValue);
  }
  if (value && typeof value === 'object') {
    const clean = {};
    for (const [k, v] of Object.entries(value)) {
      if (k.startsWith('$') || k === '__proto__' || k === 'constructor' || k === 'prototype') {
        continue;
      }
      clean[k] = sanitizeValue(v);
    }
    return clean;
  }
  return value;
}

app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  if (env.nodeEnv === 'production') {
    res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  }
  next();
});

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
app.use((req, _res, next) => {
  if (req.body && typeof req.body === 'object') {
    req.body = sanitizeValue(req.body);
  }
  if (req.query && typeof req.query === 'object') {
    for (const key of Object.keys(req.query)) {
      if (key.startsWith('$') || key === '__proto__' || key === 'constructor' || key === 'prototype') {
        delete req.query[key];
      }
    }
  }
  next();
});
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
