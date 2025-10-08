const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.json({
    message: 'Hello from Node.js Docker App!',
    timestamp: new Date().toISOString(),
    host: process.env.HOSTNAME || 'localhost'
  });
});

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', service: 'node-app' });
});

app.get('/metrics', (req, res) => {
  res.json({    
    uptime: process.uptime(),
    memory: process.memoryUsage(),
    timestamp: new Date().toISOString()
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Health check available at http://localhost:${PORT}/health`);
});