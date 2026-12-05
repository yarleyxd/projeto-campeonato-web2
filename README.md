# Projeto Campeonato Web 2 - Campeonato Esportivo

Projeto desenvolvido na disciplina de Desenvolvimento Web II utilizando Node.js, Express e SQLite.

## Equipe

- Yarley - Backend, banco de dados e seed
- Italo - Backend, autenticação e API
- Vinicius - Frontend, integração e documentação

## Tecnologias

- Node.js
- Express
- SQLite
- Better-SQLite3
- Express-Session
- Bcrypt
- HTML
- CSS
- JavaScript

## Banco de Dados

O banco de dados é composto pelas tabelas modalidades, times e usuarios.

### Tabela modalidades

- id
- nome

### Tabela times

- id
- nome
- cidade
- fundacao
- tecnico
- ativo
- modalidade_id

Cada time pertence a uma modalidade por meio do campo modalidade_id.

### Tabela usuarios

- id
- email
- senha_hash
- papel

A tabela usuarios é responsável pela autenticação e controle de permissões do sistema.

## Documentação

- docs/api.md - Documentação dos endpoints da API.
- docs/diagrama.md - Diagrama do banco de dados.

## Endpoints da API

### Times

- GET /api/times - Lista os times.
- GET /api/times/:id - Busca um time.
- POST /api/times - Cadastra um time.
- PUT /api/times/:id - Atualiza um time.
- DELETE /api/times/:id - Remove um time.

### Modalidades

- GET /api/modalidades - Lista as modalidades.

### Autenticação

- POST /auth/register - Cadastra um usuário.
- POST /auth/login - Realiza login.
- GET /auth/me - Retorna os dados do usuário autenticado.
- POST /auth/logout - Encerra a sessão.

## Matriz de Permissões

| Endpoint | Público | Usuário | Admin |
|-----------|-----------|-----------|-----------|
| GET /api/times | ✅ | ✅ | ✅ |
| GET /api/times/:id | ✅ | ✅ | ✅ |
| POST /api/times | ❌ | ✅ | ✅ |
| PUT /api/times/:id | ❌ | ✅ | ✅ |
| DELETE /api/times/:id | ❌ | ❌ | ✅ |
| GET /api/modalidades | ✅ | ✅ | ✅ |
| POST /auth/register | ✅ | ✅ | ✅ |
| POST /auth/login | ✅ | ✅ | ✅ |
| GET /auth/me | ❌ | ✅ | ✅ |
| POST /auth/logout | ❌ | ✅ | ✅ |

## Instalação e Execução

### 1. Clonar o repositório

```bash
git clone https://github.com/yarleyxd/projeto-campeonato-web2.git
cd projeto-campeonato-web2