const bcrypt = require('bcryptjs');
const { User } = require('../models');

exports.register = async (req, res) => {
    try {
        const { name, email, password, role, departmentId } = req.body;

        const passwordHash = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            passwordHash,
            role,
            departmentId
        });

        res.status(201).json({ id: user.id, name: user.name, email: user.email, role: user.role });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};