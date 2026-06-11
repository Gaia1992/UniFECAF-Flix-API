# 🎬 UniFECAF Flix API

## Descrição

A UniFECAF Flix API é uma API REST desenvolvida em Node.js para gerenciamento e consulta de filmes de uma plataforma de streaming fictícia chamada UniFECAF Flix.

O projeto foi desenvolvido utilizando a arquitetura MVC (Model-View-Controller) e banco de dados MySQL, seguindo boas práticas de desenvolvimento back-end e o padrão REST.

---

## Tecnologias Utilizadas

* Node.js
* Express.js
* MySQL
* dotenv
* Nodemon
* Arquitetura MVC
* API REST

---

## Estrutura do Projeto

```text
unifecaf-flix/
│
├── scripts/
│   └── banco.sql
│
├── src/
│   ├── config/
│   │   └── database.js
│   │
│   ├── controllers/
│   │   └── filmeController.js
│   │
│   ├── models/
│   │   └── filmeModel.js
│   │
│   ├── routes/
│   │   └── filmeRoutes.js
│   │
│   └── server.js
│
├── .env
├── package.json
└── README.md
```

---

## Funcionalidades

A API disponibiliza os seguintes endpoints:

### Listar todos os filmes

```http
GET /v1/controle-filmes/filme
```

Retorna todos os filmes cadastrados no banco de dados.

---

### Buscar filme por ID

```http
GET /v1/controle-filmes/filme/:id
```

Exemplo:

```http
GET /v1/controle-filmes/filme/1
```

Retorna os dados do filme correspondente ao ID informado.

---

### Filtrar filmes por nome

```http
GET /v1/controle-filmes/filtro/filme?nome=avatar
```

Permite pesquisar filmes utilizando o nome completo, parte do nome ou informações contidas na sinopse.

---

## Instalação

Clone o repositório:

```bash
git clone https://github.com/seu-usuario/unifecaf-flix.git
```

Acesse a pasta do projeto:

```bash
cd unifecaf-flix
```

Instale as dependências:

```bash
npm install
```

---

## Configuração do Banco de Dados

Crie um arquivo `.env` na raiz do projeto:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=sua_senha
DB_NAME=unifecaf_flix
DB_PORT=3306

PORT=8080
```

Execute o script SQL localizado em:

```text
scripts/banco.sql
```

para criar o banco e inserir os dados iniciais.

---

## Executando a Aplicação

Modo desenvolvimento:

```bash
npm run dev
```

Modo produção:

```bash
npm start
```

A aplicação será iniciada na porta configurada no arquivo `.env`.

---

## Testes

Os testes podem ser realizados utilizando:

* Postman
* Insomnia
* Navegador
* Curl

Exemplo:

```bash
curl http://localhost:8080/v1/controle-filmes/filme
```

---

## Arquitetura MVC

### Model

Responsável pelo acesso e manipulação dos dados no banco MySQL.

### Controller

Responsável por receber as requisições HTTP, processar as informações e retornar as respostas.

### Routes

Responsável pelo gerenciamento das rotas da API.

### Server

Responsável pela inicialização da aplicação e configuração do servidor Express.

---

## Objetivo Acadêmico

Este projeto foi desenvolvido para a disciplina de Web Programming for Back-End da UniFECAF, com o objetivo de aplicar conceitos de:

* Desenvolvimento Back-End
* Node.js
* MySQL
* Arquitetura MVC
* API REST
* Integração com banco de dados

---

## Autor

Bruno Gaia

Projeto acadêmico desenvolvido para fins educacionais.
