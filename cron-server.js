// cron-server.js - Mini serveur pour les cron jobs
const express = require('express');
const app = express();

const BACKEND_URL = "https://sovereign-bridge.onrender.com";

app.get('/', (req, res) => {
  res.send('Cron server for Sovereign notifications');
});

app.get('/check-notifications', async (req, res) => {
  console.log('🕐 Checking notifications...', new Date().toISOString());
  
  try {
    const response = await fetch(`${BACKEND_URL}/api/check-and-notify`, {
      method: 'POST'
    });
    const data = await response.json();
    console.log('✅ Notifications sent:', data);
    res.json(data);
  } catch (error) {
    console.error('❌ Error:', error.message);
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Cron server running on port ${PORT}`);
});
