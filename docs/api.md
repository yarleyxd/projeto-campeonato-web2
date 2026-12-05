# Documentação da API

## Base URL

`http://localhost:3000`

## Endpoints de Times

| Método | Caminho | Descrição |
|---|---|---|
| GET | `/api/times` | Lista todos os times |
| GET | `/api/times/:id` | Busca um time pelo ID |
| POST | `/api/times` | Cadastra um novo time |
| PUT | `/api/times/:id` | Atualiza um time |
| DELETE | `/api/times/:id` | Remove um time |

## Exemplo de cadastro

```json
{
  "nome": "Fortaleza",
  "cidade": "Fortaleza",
  "fundacao": 1918,
  "tecnico": "Juan Pablo Vojvoda",
  "ativo": true,
  "modalidade_id": 1
}
```

## Endpoints de Modalidades

| Método | Caminho | Descrição |
|---|---|---|
| GET | `/api/modalidades` | Lista as modalidades cadastradas |

## Filtros

A rota `/api/times` aceita filtros por query string, que podem ser combinados:

| Filtro | Descrição |
|---|---|
| `cidade` | Filtra pela cidade |
| `modalidade` | Filtra pelo nome da modalidade |
| `ativo` | Filtra por situação (1 ou 0) |
| `fundacaoMin` | Filtra pelo ano mínimo de fundação |

Exemplo:

`GET /api/times?cidade=Fortaleza`

`GET /api/times?modalidade=Futebol`

`GET /api/times?cidade=Fortaleza&modalidade=Futebol`

## Status HTTP

| Código | Significado |
|---|---|
| 200 | Sucesso |
| 201 | Criado com sucesso |
| 204 | Removido com sucesso |
| 400 | Dados ou filtros inválidos |
| 404 | Recurso não encontrado |
| 409 | Conflito de dados |

## Endpoints de Autenticação

| Método | Caminho | Descrição |
|---|---|---|
| POST | `/auth/register` | Cadastra um usuário |
| POST | `/auth/login` | Realiza o login |
| GET | `/auth/me` | Retorna o usuário autenticado |
| POST | `/auth/logout` | Encerra a sessão |

### Cadastro

`POST /auth/register`

Exemplo de corpo:

{
  "email": "usuario@campeonato.com",
  "senha": "123456"
}

Retornos:
- 201: usuário cadastrado.
- 400: dados inválidos.
- 409: email já cadastrado.

### Login

`POST /auth/login`

Exemplo de corpo:

{
  "email": "usuario@campeonato.com",
  "senha": "123456"
}

Retornos:
- 200: login realizado.
- 400: dados ausentes ou inválidos.
- 401: email ou senha incorretos.

### Usuário autenticado

`GET /auth/me`

- 200: retorna os dados do usuário autenticado.
- 401: usuário não autenticado.

### Logout

`POST /auth/logout`

- 204: sessão encerrada.

## Permissões

| Operação | Visitante | Usuário | Admin |
|---|---|---|---|
| Listar times | Permitido | Permitido | Permitido |
| Consultar time | Permitido | Permitido | Permitido |
| Cadastrar time | Negado | Permitido | Permitido |
| Editar time | Negado | Permitido | Permitido |
| Excluir time | Negado | Negado | Permitido |

## Outros Status HTTP

| Código | Significado |
|---|---|
| 401 | Usuário não autenticado |
| 403 | Usuário sem permissão |