const express = require('express');
const { Op } = require('sequelize');
const router = express.Router();
const Car = require('../models/Car');

router.get('/', async (req, res) => {
  try {
    const { category, search, min_price, max_price } = req.query;
    const where = {};
    if (category) where.category = category;
    if (search) {
      where[Op.or] = [
        { make: { [Op.like]: `%${search}%` } },
        { model: { [Op.like]: `%${search}%` } },
      ];
    }
    if (min_price) where.price = { ...where.price, [Op.gte]: min_price };
    if (max_price) where.price = { ...where.price, [Op.lte]: max_price };
    where.status = 'available';

    const cars = await Car.findAll({ where, order: [['created_at', 'DESC']] });
    res.json(cars);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const car = await Car.findByPk(req.params.id);
    if (!car) return res.status(404).json({ error: 'Car not found' });
    res.json(car);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
