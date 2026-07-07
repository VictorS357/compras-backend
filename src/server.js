require('dotenv').config();
const express = require('express');
const connection = require('./config/database');

//models
require('./models/PurchaseRequest')

const app = express();

app.get('/api/health', (req, res) => res.json({status: 'ok'}));

const PORT = process.env.PORT || 4000;

connection.
    sync({alter: true})
    .then(() => {
        console.log("Banco sincronizado com sucesso!");
        app.listen(PORT, () => {
            console.log(`Servidor rodando na porta: ${PORT}`);
        });
    }).catch(err => console.error('Erro ao conectar no banco:', err));