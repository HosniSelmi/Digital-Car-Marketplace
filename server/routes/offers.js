const express = require('express');
const router = express.Router();
const Offer = require('../models/Offer');
const Car = require('../models/Car');
const { authMiddleware } = require('../middleware/auth');

router.post('/', async (req, res) => {
  try {
    const { car_id, client_name, client_email, client_phone, offered_price, message } = req.body;
    const car = await Car.findByPk(car_id);
    if (!car) return res.status(404).json({ error: 'Car not found' });
    if (car.status !== 'available') return res.status(400).json({ error: 'Car is not available' });
    if (offered_price <= 0) return res.status(400).json({ error: 'Invalid offer price' });

    const offer = await Offer.create({
      car_id, client_name, client_email, client_phone, offered_price, message,
    });
    res.status(201).json(offer);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/', authMiddleware, async (req, res) => {
  try {
    const offers = await Offer.findAll({
      include: [{ model: Car, attributes: ['make', 'model', 'year', 'price'] }],
      order: [['created_at', 'DESC']],
    });
    res.json(offers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
