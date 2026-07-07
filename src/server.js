require('dotenv').config();
const express = require('express');
const sequelize = require('./config/database');

const app = express();

app.get('/api/health', (req, res) => res.json({status: 'ok'}));

const PORT = process.env.PORT || 4000;

sequelize.
    authenticate()
    .then(() => {
        console.log("Conectado ao MySQL com sucesso");
        app.listen(PORT, () => {
            console.log(`Servidor rodando na porta: ${PORT}`);
        });
    }).catch(err => console.error('Erro ao conectar no banco:', err));