const express = require('express');
require('dotenv').config();

const app = express();

app.use(express.json());

require('./config/database');

const filmeRoutes = require('./routes/filmeRoutes');

app.use('/v1/controle-filmes', filmeRoutes);

const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});