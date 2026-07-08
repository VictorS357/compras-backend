const connection = require('../config/database');
const Department = require('./Department');
const PurchaseRequest = require('./PurchaseRequest');
const User = require('./User');

Department.hasMany(PurchaseRequest, {foreignKey: 'departmentId'});
PurchaseRequest.belongsTo(Department, {foreignKey: 'departmentId'});

Department.hasMany(User, { foreignKey: 'departmentId' });
User.belongsTo(Department, { foreignKey: 'departmentId'});

module.exports = { connection, Department, PurchaseRequest, User };