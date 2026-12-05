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
npm install
```

### 2. Configurar as variáveis de ambiente

Crie o arquivo `backend/.env` com as seguintes variáveis:

```env
SESSION_SECRET=chave_local_de_desenvolvimento
FRONTEND_ORIGIN=http://localhost:5500
SEED_ADMIN_PASSWORD=senha_admin_de_teste
SEED_USER_PASSWORD=senha_usuario_de_teste
```

### 3. Criar o banco de dados e usuários

Na pasta raiz do projeto, execute:

```bash
npm run seed
```

### 4. Iniciar o servidor

```bash
npm run dev
```

O backend ficará disponível em:

`http://localhost:3000`

Abra o frontend com o Live Server na porta 5500.

### Usuários para teste

| Papel | Email |
|---|---|
| Admin | admin@campeonato.com |
| Usuário | usuario@campeonato.com |

As senhas são os valores configurados em `SEED_ADMIN_PASSWORD` e `SEED_USER_PASSWORD` no arquivo `.env`.

## Parte 3 — Autenticação e Controle de Acesso

Nesta etapa foram implementados:

- Cadastro e login de usuários.
- Armazenamento de senhas com hash bcrypt.
- Controle de sessão com express-session.
- Autenticação e autorização por papel.
- Permissões para visitantes, usuários e administradores.
- Proteção das rotas da API.

### Testes realizados

Foram realizados oito testes manuais utilizando PowerShell para verificar a autenticação e o controle de permissões da API.

| Nº | Requisição | Situação testada | Resultado |
|---|---|---|---|
| 1 | GET /api/times | Listagem sem login | 200 OK |
| 2 | POST /api/times | Cadastro sem login | 401 Unauthorized |
| 3 | POST /auth/register | Cadastro com senha menor que 6 caracteres | 400 Bad Request |
| 4 | POST /auth/register | Cadastro com e-mail já existente | 409 Conflict |
| 5 | POST /auth/login | Login com senha incorreta | 401 Unauthorized |
| 6 | POST /api/times | Cadastro de time como usuário autenticado | 201 Created |
| 7 | DELETE /api/times/11 | Exclusão de time como usuário comum | 403 Forbidden |
| 8 | DELETE /api/times/11 | Exclusão de time como administrador | 204 No Content |

Todos os oito testes apresentaram os resultados esperados.