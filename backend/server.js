require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const app = express();

// ===== GLOBAL ERROR HANDLERS =====
process.on('uncaughtException', (err) => {
  console.error('UNCAUGHT EXCEPTION:', err && err.stack ? err.stack : err);
  // optional: allow process to exit after logging
  process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('UNHANDLED REJECTION at:', promise, '\nreason:', reason);
  // optional: allow process to exit after logging
  process.exit(1);
});

// Graceful shutdown helper (will be set after server starts)
let server;
const gracefulShutdown = async (signal) => {
  try {
    console.log(`${signal} received — closing server and DB connections...`);
    if (server) {
      // stop accepting new connections
      await new Promise((resolve, reject) => server.close((err) => (err ? reject(err) : resolve())));
      console.log('HTTP server closed');
    }
    // close mongoose connection if open
    try {
      await mongoose.disconnect();
      console.log('MongoDB disconnected');
    } catch (err) {
      console.warn('Error while disconnecting MongoDB:', err && err.stack ? err.stack : err);
    }
  } catch (err) {
    console.error('Error during graceful shutdown:', err && err.stack ? err.stack : err);
  } finally {
    process.exit(0);
  }
};

process.on('SIGINT', () => gracefulShutdown('SIGINT'));
process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));

// MIDDLEWARE
app.use(express.json());
// allow FRONTEND_URL from env, but fallback to localhost during dev
const corsOrigin = process.env.FRONTEND_URL || ['http://localhost:3000', 'http://127.0.0.1:3000'];
app.use(cors({ origin: corsOrigin, credentials: true }));

// === Serve frontend build (static files) ===
// Ensure the built frontend (Vite `dist`) is copied to backend/public
app.use(express.static(path.join(__dirname, 'public')));

// ROUTES (API)
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/reports', require('./routes/reportRoutes'));

// Basic health route
app.get('/health', (req, res) => res.send('ok'));

// === SPA fallback (safe) ===
// For any request that isn't an API call, return the frontend index.html
app.use((req, res, next) => {
  // Let API routes respond normally
  if (req.path.startsWith('/api')) return next();

  const indexPath = path.join(__dirname, 'public', 'index.html');
  res.sendFile(indexPath, (err) => {
    if (err) {
      console.error('Error sending index.html:', err && err.stack ? err.stack : err);
      // If index is missing or another error occurs, pass to next error handler
      next(err);
    }
  });
});


const PORT = process.env.PORT || 5000;
const HOST = '0.0.0.0'; // bind to all interfaces for local testing

// CONNECT DB & START SERVER
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected');

    // Start the server and keep reference for graceful shutdown
    server = app.listen(PORT, HOST, () => {
      console.log(`Server listening on ${HOST}:${PORT}`);
    });

    server.on('error', (err) => {
      console.error('SERVER ERROR:', err && err.stack ? err.stack : err);
    });
  })
  .catch(err => {
    console.error('DB connection error:', err && err.stack ? err.stack : err);
    // exit with failure after logging
    process.exit(1);
  });
