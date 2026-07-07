const { DataTypes } = require('sequelize');
const connection = require('../config/database');

const PurchaseRequest = connection.define('PurchaseRequest', {
    itemName: {type: DataTypes.STRING, allownull: false},
    quantity: {type: DataTypes.INTEGER, allownull: false, defaultValue: 1},
    estimatedValue: {type: DataTypes.DECIMAL(12, 2), allownull: false},
    status: {
        type: DataTypes.ENUM('solicitado', 'aprovado', 'recusado', 'comprado', 'recebido'),
        defaultValue: 'solicitado',
    },
}, {
    tableName: 'purchase_requests',
    timestamps: true,
});

module.exports = PurchaseRequest;