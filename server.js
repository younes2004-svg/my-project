const express = require('express');
const path = require('path');
const config = require('./src/config/config');
const errorHandler = require('./src/middleware/errorHandler');
const chatRoutes = require('./src/routes/chatRoutes');

const app = express();

// Security middleware
app.use(express.json({ limit: '10kb' }));
app.disable('x-powered-by');

// Static files with caching
app.use(express.static(path.join(__dirname, 'public'), {
  maxAge: config.staticCacheTime,
  etag: true
}));

// API routes
app.use('/api', chatRoutes);

// SPA support
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Error handling
app.use(errorHandler);

// Start server
app.listen(config.port, () => {
  console.log(`🚀 Server running in ${config.nodeEnv} mode on port ${config.port}`);
}).on('error', (err) => {
  console.error('Server failed to start:', err);
  process.exit(1);
});

