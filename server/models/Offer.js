const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Car = require('./Car');

const Offer = sequelize.define('Offer', {
  car_id: { type: DataTypes.INTEGER, allowNull: false },
  client_name: { type: DataTypes.STRING, allowNull: false },
  client_email: { type: DataTypes.STRING, allowNull: false },
  client_phone: { type: DataTypes.STRING },
  offered_price: { type: DataTypes.DECIMAL(12, 2), allowNull: false },
  message: { type: DataTypes.TEXT },
  status: { type: DataTypes.STRING, defaultValue: 'pending' },
}, {
  underscored: true,
});

Offer.belongsTo(Car, { foreignKey: 'car_id' });
Car.hasMany(Offer, { foreignKey: 'car_id' });

module.exports = Offer;
