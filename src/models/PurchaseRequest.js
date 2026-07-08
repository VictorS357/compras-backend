const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const PurchaseRequest = sequelize.define('PurchaseRequest', {
  itemName: { type: DataTypes.STRING, allowNull: false },
  quantity: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 1 },
  estimatedValue: { type: DataTypes.DECIMAL(12, 2), allowNull: false },
  status: {
    type: DataTypes.ENUM('solicitado', 'aprovado', 'recusado', 'comprado', 'recebido'),
    defaultValue: 'solicitado',
  },
}, {
  tableName: 'purchase_requests',
  timestamps: true,
});

module.exports = PurchaseRequest;