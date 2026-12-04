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

