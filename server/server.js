require('dotenv').config();
const express = require('express');
const cors = require('cors');
const sequelize = require('./config/database');
const Car = require('./models/Car');
const Offer = require('./models/Offer');

const app = express();

app.use(cors({
  origin: process.env.CLIENT_URL || '*',
  methods: ['GET', 'POST'],
}));
app.use(express.json());

app.use('/api/cars', require('./routes/cars'));
app.use('/api/offers', require('./routes/offers'));
app.use('/api/auth', require('./routes/auth'));

const PORT = process.env.PORT || 5000;

async function start() {
  if (process.env.DATABASE_URL) {
    const sanitized = process.env.DATABASE_URL.replace(/\/\/[^:]+:[^@]+@/, '//user:pass@');
    console.log('DATABASE_URL is set:', sanitized);
  } else {
    console.log('DATABASE_URL is NOT set. Using:', {
      host: process.env.DB_HOST || 'localhost',
      port: process.env.DB_PORT || 5432,
      database: process.env.DB_NAME || 'car_marketplace',
      user: process.env.DB_USER || 'postgres',
    });
  }
  try {
    await sequelize.authenticate();
    console.log('Database connected');
    await sequelize.sync({ alter: true });
    console.log('Tables synced');
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  } catch (err) {
    console.error('DB error:', err);
  }
}

start();
