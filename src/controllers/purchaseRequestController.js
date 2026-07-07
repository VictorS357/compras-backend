const PurchaseRequest = require('../models/PurchaseRequest');

exports.create = async (req, res) => {
    try {
        const { itemName, quantity, estimatedValue } = req.body;

        const request = await PurchaseRequest.create({
            itemName,
            quantity,
            estimatedValue
        });

        res.status(201).json(request);
    } catch (err) {
        res.status(501).json({ error: err.message });
    }
}

exports.list = async (req, res) => {
    const requests = await PurchaseRequest.findAll({ order: [['createdAt', 'DESC']] });
    res.json(requests); 
}