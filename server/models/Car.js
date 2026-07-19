const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Car = sequelize.define('Car', {
  make: { type: DataTypes.STRING, allowNull: false },
  model: { type: DataTypes.STRING, allowNull: false },
  year: { type: DataTypes.INTEGER, allowNull: false },
  price: { type: DataTypes.DECIMAL(12, 2), allowNull: false },
  mileage: { type: DataTypes.INTEGER, allowNull: false },
  transmission: { type: DataTypes.STRING },
  fuel_type: { type: DataTypes.STRING },
  description: { type: DataTypes.TEXT },
  image_url: { type: DataTypes.TEXT },
  category: { type: DataTypes.STRING },
  badge: { type: DataTypes.STRING },
  features: { type: DataTypes.JSON },
  status: { type: DataTypes.STRING, defaultValue: 'available' },
}, {
  underscored: true,
});

module.exports = Car;
