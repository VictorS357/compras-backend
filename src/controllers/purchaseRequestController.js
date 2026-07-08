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

exports.update = async (req, res) => {
    try {
        const { id } = req.params;
        const { itemName, quantity, estimatedValue, departmentId } = req.body;

        const request = await PurchaseRequest.findByPk(id);
        if(!request) {
            return res.status(404).json({ error: "Solicitação não encontrada" });
        }

        await request.update({ itemName, quantity, estimatedValue, departmentId });

        res.json(request);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

exports.remove = async (req, res) => {
    try {
        const { id } = req.params;

        const request = await PurchaseRequest.findByPk(id);
        if(!request) {
            return res.status(404).json({ error: 'Solicitação não encontrada' });
        }

        await request.destroy();

        res.status(204).send();
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

exports.approve = async (req, res) => {
    try {
        const { id } = req.params;
        const { decision } = req.body;

        const request = await PurchaseRequest.findByPk(id);
        if(!request) {
            return res.status(404).json({ error: 'Solicitação não encontrada' });
        }

        request.status = decision === 'aprovado' ? 'aprovado' : 'recusado';
        await request.save();

        res.json(request);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}