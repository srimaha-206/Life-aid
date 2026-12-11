import app from './app.js';

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`=======================================================`);
  console.log(`🏥 LIFE AID – Emergency Guidance Backend API Server`);
  console.log(`🚀 Server running on: http://localhost:${PORT}`);
  console.log(`🩺 Health check:      http://localhost:${PORT}/api/health`);
  console.log(`📋 Conditions API:    http://localhost:${PORT}/api/conditions`);
  console.log(`🚨 Assessment API:    POST http://localhost:${PORT}/api/assess`);
  console.log(`=======================================================`);
});
