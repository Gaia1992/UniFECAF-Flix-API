CREATE DATABASE IF NOT EXISTS unifecaf_flix;

USE unifecaf_flix;

CREATE TABLE filmes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(150) NOT NULL,
    sinopse TEXT NOT NULL
);

INSERT INTO filmes (nome, sinopse) VALUES
('Avatar', 'Filme de ficção científica dirigido por James Cameron'),
('Vingadores: Ultimato', 'Os heróis enfrentam Thanos na batalha final'),
('Interestelar', 'Uma missão espacial para salvar a humanidade'),
('Batman: O Cavaleiro das Trevas', 'Batman enfrenta o Coringa em Gotham'),
('Homem-Aranha: Sem Volta Para Casa', 'Peter Parker enfrenta desafios no multiverso');