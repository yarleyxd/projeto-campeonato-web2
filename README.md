# Projeto Campeonato Web 2 - Campeonato Esportivo

Projeto desenvolvido na disciplina de Desenvolvimento Web II utilizando Node.js, Express e SQLite.

## Equipe

Yarley - Backend, Banco de dados e Seed
Italo - Backend e api
Vinicius - Frontend, integração e documentação

## Tecnologias

- Node.js
- Express
- SQLite
- Better-SQLite3
- HTML
- CSS
- JavaScript

## Banco de Dados

O banco de dados possui duas tabelas relacionadas.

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

Cada time pertence a uma modalidade por meio do campo `modalidade_id`.

## Documentação

- `docs/api.md` - Documentação dos endpoints da API.
- `docs/diagrama.md` - Diagrama do banco de dados.

## Endpoints da API

### Times

- GET `/api/times` - Lista os times.
- GET `/api/times/:id` - Busca um time.
- POST `/api/times` - Cadastra um time.
- PUT `/api/times/:id` - Atualiza um time.
- DELETE `/api/times/:id` - Exclui um time.

### Modalidades

- GET `/api/modalidades` - Lista as modalidades.

## Instalação e execução

### 1. Clonar o repositório

```bash
git clone https://github.com/yarleyxd/projeto-campeonato-web2.git
cd projeto-campeonato-web2
```

### 2. Instalar as dependências

```bash
npm install
```

### 3. Popular o banco de dados

```bash
npm run seed
```

### 4. Iniciar o servidor

```bash
npm run dev
```

O servidor ficará disponível em:

`http://localhost:3000`

### 5. Abrir o frontend

Abra a pasta `frontend` no VS Code e execute o arquivo `index.html` utilizando a extensão Live Server.

## Parte 2

Implementação da persistência com SQLite, organização da API em camadas MVC, utilização de CORS, operações CRUD, filtros combináveis e integração do frontend com a API.