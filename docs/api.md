# Documentação da API

Base URL:

`http://localhost:3000`

## Endpoints de Times

| Método | Caminho | Descrição |
|----------|----------|----------|
| GET | /times | Lista todos os times |
| GET | /times/:id | Retorna um time pelo ID |
| POST | /times | Cadastra um novo time |
| PUT | /times/:id | Atualiza todos os dados de um time |
| PATCH | /times/:id | Atualiza apenas os campos enviados |
| DELETE | /times/:id | Remove um time |

### Exemplo de cadastro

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

### Status HTTP

| Código | Significado |
|----------|----------|
| 200 | Sucesso |
| 201 | Criado com sucesso |
| 204 | Removido com sucesso |
| 400 | Dados inválidos |
| 404 | Recurso não encontrado |
| 409 | Conflito de dados |

## Modalidades

| Método | Caminho | Descrição |
|----------|----------|----------|
| GET | /modalidades | Lista as modalidades cadastradas |

## Filtros

A rota `/times` pode utilizar filtros por query string.

Exemplo:

```http
GET /times?cidade=Fortaleza
```

```http
GET /times?fundacaoMin=1900
```

## Funcionalidades Futuras

- Cadastro de jogadores
- Cadastro de partidas
- Relatórios do campeonato
- Autenticação de usuários