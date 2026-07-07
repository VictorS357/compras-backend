const connection = require('../config/database');
const Department = require('./Department');
const PurchaseRequest = require('./PurchaseRequest');

Department.hasMany(PurchaseRequest, {foreignKey: 'departmentId'});
PurchaseRequest.belongsTo(Department, {foreignKey: 'departmentId'});

module.exports = { connection, Department, PurchaseRequest };