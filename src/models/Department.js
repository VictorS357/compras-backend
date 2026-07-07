const { DataTypes } = require('sequelize');
const connection = require('../config/database');

const Department = connection.define('Department', {
    name: {type: DataTypes.STRING, allownull: false, unique: true},
}, {
    tableName: 'departments',
    timestamps: true,
});

module.exports = Department;