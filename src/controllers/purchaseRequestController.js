const { PurchaseRequest, Department } = require('../models');

exports.create = async (req, res) => {
    try {
        const { itemName, quantity, estimatedValue, departmentId } = req.body;

        const request = await PurchaseRequest.create({
            itemName,
            quantity,
            estimatedValue,
            departmentId
        });

        res.status(201).json(request);
    } catch (err) {
        res.status(501).json({ error: err.message });
    }
}

exports.list = async (req, res) => {
    const requests = await PurchaseRequest.findAll({ 
        include: [Department],
        order: [['createdAt', 'DESC']],
    });
    res.json(requests); 
}