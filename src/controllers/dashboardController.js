const { PurchaseRequest, Department } = require('../models');

exports.summary = async (req, res) => {
  try {
    const requests = await PurchaseRequest.findAll({ include: [Department] });

    const byDepartment = {};
    requests.forEach((r) => {
      const dep = r.Department ? r.Department.name : 'Sem departamento';
      byDepartment[dep] = (byDepartment[dep] || 0) + Number(r.estimatedValue);
    });

    const spendByDepartment = Object.entries(byDepartment).map(([name, total]) => ({
      name,
      total,
    }));

    const pending = requests.filter((r) => r.status === 'solicitado').length;
    const approved = requests.filter((r) => r.status === 'aprovado').length;
    const rejected = requests.filter((r) => r.status === 'recusado').length;
    const totalValue = requests.reduce((sum, r) => sum + Number(r.estimatedValue), 0);

    res.json({ spendByDepartment, pending, approved, rejected, total: requests.length, totalValue });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};