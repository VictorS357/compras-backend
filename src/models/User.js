const { DataTypes } = require('sequelize');
const connection = require('../config/database');

const User = connection.define('User', {
    name: { type: DataTypes.STRING, allownull: false },
    email: { type: DataTypes.STRING, allownull: false, unique: true },
    passwordHash: { type: DataTypes.STRING, allownull: false },
    role: {
        type: DataTypes.ENUM('solicitante', 'gestor'),
        defaultValue: 'solicitante',
    },
}, {
    taleName: 'users',
    timestamps: true
});

module.exports = User;