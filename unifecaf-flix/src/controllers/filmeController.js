const Filme = require('../models/filmeModel');

const listar = (req, res) => {
    Filme.listarFilmes((erro, resultados) => {
        if (erro) {
            return res.status(500).json({ erro: erro.message });
        }

        res.status(200).json(resultados);
    });
};

const buscarPorId = (req, res) => {
    const { id } = req.params;

    Filme.buscarFilmePorId(id, (erro, resultados) => {
        if (erro) {
            return res.status(500).json({ erro: erro.message });
        }

        if (resultados.length === 0) {
            return res.status(404).json({
                mensagem: 'Filme não encontrado'
            });
        }

        res.status(200).json(resultados[0]);
    });
};

const filtrar = (req, res) => {
    const { nome } = req.query;

    Filme.filtrarFilmes(nome, (erro, resultados) => {
        if (erro) {
            return res.status(500).json({ erro: erro.message });
        }

        res.status(200).json(resultados);
    });
};

module.exports = {
    listar,
    buscarPorId,
    filtrar
};