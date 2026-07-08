require('dotenv').config();
const express = require('express');
const cors = require('cors')
const { connection } = require('./models');
const purchaseRequestRoutes = require('./routes/purchaseRequestRoutes');
const authRoutes = require('./routes/authRoutes');
const departmentRoutes = require('./routes/departmentRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');

const app = express();
app.use(cors());
app.use(express.json())

app.get('/api/health', (req, res) => res.json({status: 'ok'}));
app.use('/api/purchase-requests', purchaseRequestRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/departments', departmentRoutes);
app.use('/api/dashboard', dashboardRoutes);

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));