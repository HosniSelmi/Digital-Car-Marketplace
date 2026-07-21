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
  { make: 'Porsche', model: '911 Carrera S', year: 2022, price: 112500, mileage: 12000, transmission: 'Auto', fuel_type: 'Gasoline', image_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuACVZ7EcfKeiik2sr7T1KzQTqxtc5dHisqi6AtK7CK3F-sJsfXZ53j69y7Hh1mnGo_vsHWXUoUUSGwdBg3kabfkhbRH_26fsjO2HavsNrWuhDDTnjOXIyXN0kPFtC2JOF-E5yopdpBtVcdmyOtGY82bjx8kAkwE7jPZP5HxoRuCjmqX4TEHFXY5eBIlRKXofH1xJn-aPjZrOAEtHAUZmMEvrbyUkhuXQX7SPyJ6_F-n8GVzydno3o6Cy2eSEyjDjxmCMQPNT5IwMIiN', category: 'Luxury', badge: 'Certified', features: ['12k mi', 'Auto'] },
  { make: 'Tesla', model: 'Model 3 Performance', year: 2023, price: 54900, mileage: 5000, transmission: 'Auto', fuel_type: 'Electric', image_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBRiAo0608_xEcIcX9Dvk6vYICM7NQEDOSAMfqOtdS6rFjH7x8iHvFWkCR1X8rPWG1El80J9p6WpWTSAXzpAiJwRtBdtz99JwUB6VkJ8OzAVRaMH-E1YBiilKKlao52r36aFtOA-qeX_iNLORZxYaH5iGA8qQ2RDb506pRz7__ocVzAvld_URKxuG0SAGAt6upaNbU_Hj_J7w_hxYXlg2nQi6YFc2h-OQuGP8n0T0DHK7SEpKhUK0YrkBkLqC-557Mlq_w3Pxqp5SS2', category: 'Electric', badge: 'Free Delivery', features: ['5k mi', 'Vegan Leather'] },
  { make: 'Land Rover', model: 'Range Rover Sport', year: 2021, price: 72000, mileage: 28000, transmission: 'Auto', fuel_type: 'Gasoline', image_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA_x91A7m0wrhSqyKXlDRSry0wisbfB9qAcb3oxAFuqOrk_-e3xlwU0rP0diea9I6kG5CfZiT1TgwesgcI__U5_lzurYHFzmKbPWKvXSTGNoHK8mkwpWf1qlhKSv-yI2jfnfnFxX0aiy09qjDn1ErNd-6fjzoFXS2_XasPo-DjY58faB5hYfsVtNwHYCi0WOdz8H-kNKrVU5juzxOHjjstwk_D4fDkeNHLkVTjgKCk0Gb-QV-K-2lt3iTBVEJuVVEVAREpH5i3LpZxz', category: 'SUVs', badge: 'Certified', features: ['28k mi', 'AWD'] },
  { make: 'Audi', model: 'RS5 Sportback', year: 2022, price: 84500, mileage: 15000, transmission: 'Auto', fuel_type: 'Gasoline', image_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC3xXguJ-WUup1tv5FcH4bOKIgBgOfKmXRx_FdSPspheTxwxJujkcNM7OJ1n6TTQcGla0rleHXxc8uVr7sHBziRzmHPd9RD5zaqtBqLTJFdJ9fRd4DDsp1TUqUh4OOu7eUsCm1DopvHvIjQoBvoqULurCB-GL6CPA0r_wEDWnCI5xX7BNj6muULpCjg9tPu7o21pc2R3AdVUiGCHoMcZh2rwixnqjMcaQstLdUMdBh2V3_sEJY82w3NLK602io86MGuDBZ6hnssOx', category: 'Luxury', badge: 'Just Listed', features: ['15k mi', 'V6 Turbo'] },
  { make: 'BMW', model: 'X5 xDrive40i', year: 2023, price: 68500, mileage: 8000, transmission: 'Auto', fuel_type: 'Gasoline', image_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB5KC0NYc4neioeU_oM2isPcC_9WBDonkpGPuU9soRu2Gh_jLW9MA89js90RYK23MEJPKMpNyGa7dtVgSHScrfW_HbxsU-cOzl2trbY6Z0_6sRp_JKN-9bjTeGPlh3i0pRyBzVWwXg8dsE6mU-HNpJbSwEmwLpFwL3eHOTY9di6Ar-p1-gWXvTJa8oaOf9Zierc_NHfLs9SSxtRdKEdCJWQJfKKKslQ5gfKpRFZyTm4h70_0zadu83t5lUAhXypW5PAMR3qvFVjiaXe', category: 'SUVs', badge: 'Certified', features: ['8k mi', 'AWD'] },
  { make: 'Ford', model: 'F-150 Lariat', year: 2022, price: 52500, mileage: 22000, transmission: 'Auto', fuel_type: 'Gasoline', image_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC9HYREjSBzqBFC2Os6mGh7ZRWO_m_KpTpcsJ-CvQXJhjvvoShkGwfsysaub-8QJvVJVhPIZyCfPKNZs_-6OaZpPKkVux0J5DD1jBQ8uIju-wVD9mWRdBIo-hRoXQRsb_SLwqo90ESKFyNShJHou7h3UuIBHgxnjXkZ884F4jTA8QEU_dKt-nEtYkaj-ni4vHMfhhWDciEo4X3AJbG7fiCeRfaTxUghTaO0VFVt90e5u4-meWM6bwAtC66clLjPpHFlpQKf2BhD2r4f', category: 'Trucks', badge: 'Certified', features: ['22k mi', '4WD'] },
];

const PORT = process.env.PORT || 5000;

async function start() {
  try {
    await sequelize.authenticate();
    console.log('Database connected');
    await sequelize.sync({ alter: true });

    const count = await Car.count();
    if (count === 0) {
      await Car.bulkCreate(seedCars);
      console.log(`${seedCars.length} seed cars added`);
    }

    console.log('Tables synced');
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  } catch (err) {
    console.error('DB error:', err);
  }
}

start();
