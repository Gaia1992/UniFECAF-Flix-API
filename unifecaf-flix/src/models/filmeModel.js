const conexao = require('../config/database');

const listarFilmes = (callback) => {
    conexao.query(
        'SELECT * FROM filmes',
        callback
    );
};

const buscarFilmePorId = (id, callback) => {
    conexao.query(
        'SELECT * FROM filmes WHERE id = ?',
        [id],
        callback
    );
};

const filtrarFilmes = (nome, callback) => {
    conexao.query(
        'SELECT * FROM filmes WHERE nome LIKE ? OR sinopse LIKE ?',
        [`%${nome}%`, `%${nome}%`],
        callback
    );
};

module.exports = {
    listarFilmes,
    buscarFilmePorId,
    filtrarFilmes
};