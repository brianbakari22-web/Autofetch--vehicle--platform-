const express = require('express');
const cors = require('cors');
const helmet = require('helmet');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Basic health check
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'AutoFetch Backend is running',
    timestamp: new Date().toISOString()
  });
});

// Root route
app.get('/', (req, res) => {
  res.json({
    message: '🚗 AutoFetch Vehicle Concierge API',
    version: '1.0.0',
    endpoints: {
      health: '/health',
      docs: '/api/docs (coming soon)'
    }
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚗 AutoFetch Backend running on port ${PORT}`);
  console.log(`📋 Health check: http://localhost:${PORT}/health`);
});
