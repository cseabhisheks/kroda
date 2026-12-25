require('dotenv').config();

const parsePositiveInt = (value, fallback) => {
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
};

const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: parsePositiveInt(process.env.PORT, 5000),
  mongodbUri: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/kroda_infotech',
  clientOrigins: (process.env.CLIENT_ORIGIN || '*')
    .split(',')
    .map((origin) => origin.trim().replace(/\/+$/, ''))
    .filter(Boolean),
  admin: {
    password: (process.env.ADMIN_PASSWORD || '').trim(),
    sessionSecret: (process.env.ADMIN_SESSION_SECRET || '').trim(),
    sessionTtlHours: parsePositiveInt(process.env.ADMIN_SESSION_TTL_HOURS, 12),
  },
};

function isAdminAuthConfigured() {
  return env.admin.password.length > 0;
}

if (!isAdminAuthConfigured()) {
  console.warn(
    '[Config Warning] ADMIN_PASSWORD is not set in environment variables. Admin login is disabled until ADMIN_PASSWORD is configured.'
  );
}

module.exports = {
  env,
  isAdminAuthConfigured,
};
