const { Department } = require('../models');

exports.list = async (req, res) => {
    const departments = await Department.findAll({ order: [['name', 'ASC']] });
    res.json(departments);
};