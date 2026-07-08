const jwt = require('jsonwebtoken');

function authenticate(req, res, next) {
    const header = req.headers.authorization;
    if(!header) {
        return res.status(401).json({ error: 'Token ausente' });
    }

    const token = header.split(' ')[1];

    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET);
        req.user = payload;
        next();
    } catch (err) {
        res.status(401).json({ error: 'Token inválido'})
    }
}

function authorize(...roles) {
    return (req, res, next) => {
        if(!roles.includes(req.user.role)) {
            return res.status(403).json({ error: 'Sem permissão para esta ação' });
        }
        next();
    };
}

module.exports = { authenticate, authorize };