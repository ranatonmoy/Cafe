const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const db = require('./config/db');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const menuRoutes = require('./routes/menuRoutes');
const orderRoutes = require('./routes/orderRoutes');
const statsRoutes = require('./routes/statsRoutes');

app.use('/api/menu', menuRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/stats', statsRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    timestamp: new Date().toISOString(),
    service: 'SilliCat Cafe API',
    usingMySQLFallback: db.getIsFallback()
  });
});

// Initialize database & start server
async function startServer() {
  await db.initDbConnection();
  app.listen(PORT, () => {
    console.log(`====================================================`);
    console.log(`☕ SilliCat Cafe Server running on http://localhost:${PORT}`);
    console.log(`====================================================`);
  });
}

startServer();
