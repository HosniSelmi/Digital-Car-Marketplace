require('dotenv').config();
const express = require('express');
const cors = require('cors');
const sequelize = require('./config/database');
const Car = require('./models/Car');
const Offer = require('./models/Offer');
const { authMiddleware } = require('./middleware/auth');

const app = express();

app.use(cors({
  origin: process.env.CLIENT_URL || '*',
  methods: ['GET', 'POST', 'DELETE'],
}));
app.use(express.json());

app.use('/api/cars', require('./routes/cars'));
app.use('/api/offers', require('./routes/offers'));
app.use('/api/auth', require('./routes/auth'));

app.post('/api/admin/cars', authMiddleware, async (req, res) => {
  try {
    const car = await Car.create(req.body);
    res.status(201).json(car);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.get('/api/admin/cars', authMiddleware, async (req, res) => {
  try {
    const cars = await Car.findAll({ order: [['created_at', 'DESC']] });
    res.json(cars);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/admin/cars/:id', authMiddleware, async (req, res) => {
  try {
    await Car.destroy({ where: { id: req.params.id } });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const seedCars = [
  { make: 'Porsche', model: '911 Carrera S', year: 2022, price: 112500, mileage: 12000, transmission: 'Auto', fuel_type: 'Gasoline', image_url: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80', category: 'Luxury', badge: 'Certified', features: ['12k mi', 'Auto'] },
  { make: 'Tesla', model: 'Model 3 Performance', year: 2023, price: 54900, mileage: 5000, transmission: 'Auto', fuel_type: 'Electric', image_url: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&q=80', category: 'Electric', badge: 'Free Delivery', features: ['5k mi', 'Vegan Leather'] },
  { make: 'Land Rover', model: 'Range Rover Sport', year: 2021, price: 72000, mileage: 28000, transmission: 'Auto', fuel_type: 'Gasoline', image_url: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80', category: 'SUVs', badge: 'Certified', features: ['28k mi', 'AWD'] },
  { make: 'Audi', model: 'RS5 Sportback', year: 2022, price: 84500, mileage: 15000, transmission: 'Auto', fuel_type: 'Gasoline', image_url: 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=800&q=80', category: 'Luxury', badge: 'Just Listed', features: ['15k mi', 'V6 Turbo'] },
  { make: 'BMW', model: 'X5 xDrive40i', year: 2023, price: 68500, mileage: 8000, transmission: 'Auto', fuel_type: 'Gasoline', image_url: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80', category: 'SUVs', badge: 'Certified', features: ['8k mi', 'AWD'] },
  { make: 'Ford', model: 'F-150 Lariat', year: 2022, price: 52500, mileage: 22000, transmission: 'Auto', fuel_type: 'Gasoline', image_url: 'https://images.unsplash.com/photo-1605894125667-36b4ce7b91fb?w=800&q=80', category: 'Trucks', badge: 'Certified', features: ['22k mi', '4WD'] },
  { make: 'Mercedes-Benz', model: 'C-Class AMG', year: 2023, price: 68500, mileage: 6000, transmission: 'Auto', fuel_type: 'Gasoline', image_url: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80', category: 'Luxury', badge: 'New Arrival', features: ['6k mi', 'AMG Package'] },
  { make: 'Toyota', model: 'GR Supra', year: 2023, price: 53500, mileage: 4000, transmission: 'Manual', fuel_type: 'Gasoline', image_url: 'https://images.unsplash.com/photo-1556801712-76c8eb07bbc9?w=800&q=80', category: 'Sports', badge: 'Just Listed', features: ['4k mi', 'Manual'] },
  { make: 'Lexus', model: 'RX 350 F Sport', year: 2022, price: 49500, mileage: 18000, transmission: 'Auto', fuel_type: 'Hybrid', image_url: 'https://images.unsplash.com/photo-1621786030484-4c392eed7cd4?w=800&q=80', category: 'SUVs', badge: 'Certified', features: ['18k mi', 'Hybrid'] },
  { make: 'Chevrolet', model: 'Corvette Stingray', year: 2023, price: 78500, mileage: 3000, transmission: 'Auto', fuel_type: 'Gasoline', image_url: 'https://images.unsplash.com/photo-1566473965997-3de9c817e938?w=800&q=80', category: 'Sports', badge: 'New Arrival', features: ['3k mi', 'V8'] },
  { make: 'Volvo', model: 'XC90 Recharge', year: 2023, price: 71900, mileage: 7500, transmission: 'Auto', fuel_type: 'Plug-in Hybrid', image_url: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800&q=80', category: 'SUVs', badge: 'Eco Friendly', features: ['7.5k mi', 'AWD'] },
  { make: 'Mazda', model: 'MX-5 Miata RF', year: 2022, price: 41500, mileage: 9500, transmission: 'Manual', fuel_type: 'Gasoline', image_url: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&q=80', category: 'Sports', badge: 'Convertible', features: ['9.5k mi', 'Convertible'] },
];

const PORT = process.env.PORT || 5000;

async function start() {
  try {
    await sequelize.authenticate();
    console.log('Database connected');
    await sequelize.sync({ alter: true });

    const count = await Car.count();
    if (count < seedCars.length) {
      await sequelize.query('TRUNCATE "cars" RESTART IDENTITY CASCADE');
      await Car.bulkCreate(seedCars);
      console.log(`Database reseeded with ${seedCars.length} cars`);
    }

    console.log('Tables synced');
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  } catch (err) {
    console.error('DB error:', err);
  }
}

start();
