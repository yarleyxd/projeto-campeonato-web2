# Endpoints da API

Os exemplos utilizam os prefixos `/api/times`, `/api/modalidades` e `/auth`.

Todas as respostas de erro seguem o formato:

```json
{
  "erro": "mensagem clara do que deu errado"
}
```

## Endpoints implementados (Parte 1)

| Método | Caminho | O que faz | Corpo esperado | Status possíveis |
|---|---|---|---|---|
| GET | `/api/times` | Lista os times e aceita filtros por query string | Nenhum | 200, 400 |
| GET | `/api/times/:id` | Busca um time pelo ID | Nenhum | 200, 400, 404 |
| POST | `/api/times` | Cadastra um time | Campos do time | 201, 400, 401, 409 |
| PUT | `/api/times/:id` | Substitui os dados de um time | Todos os campos | 200, 400, 401, 404, 409 |
| PATCH | `/api/times/:id` | Altera somente os campos enviados | Um ou mais campos | 200, 400, 401, 404, 409 |
| DELETE | `/api/times/:id` | Remove um time | Nenhum | 204, 401, 403, 404 |

### Filtros de `GET /api/times`

Os filtros podem ser utilizados individualmente ou combinados.

| Parâmetro | Tipo | Exemplo | O que faz |
|---|---|---|---|
| `cidade` | Texto | `?cidade=Fortaleza` | Filtra os times pela cidade |
| `modalidade` | Texto | `?modalidade=Futebol` | Filtra os times pelo nome da modalidade |
| `ativo` | Número (0 ou 1) | `?ativo=1` | Filtra os times pelo estado de atividade |
| `fundacaoMin` | Número | `?fundacaoMin=2000` | Filtra os times fundados a partir do ano informado |

Exemplo de combinação:

`/api/times?cidade=Fortaleza&modalidade=Futebol`

### Exemplo de item

```json
{
  "id": 1,
  "nome": "Corinthians",
  "cidade": "Fortaleza",
  "fundacao": 1910,
  "tecnico": "Nome do técnico",
  "ativo": true,
  "modalidade_id": 1
}
```

## Endpoints implementados (Partes 2 e 3)

| Método | Caminho | O que faz | Parte |
|---|---|---|---|
| GET | `/api/modalidades` | Lista as modalidades cadastradas | Parte 2 |
| GET | `/auth/me` | Consulta os dados do usuário autenticado | Parte 3 |
| POST | `/auth/register` | Registra um novo usuário | Parte 3 |
| POST | `/auth/login` | Realiza o login do usuário | Parte 3 |
| POST | `/auth/logout` | Encerra a sessão do usuário | Parte 3 |
| POST | `/api/times` | Cadastra um time com autenticação | Parte 3 |
| DELETE | `/api/times/:id` | Exclui um time com permissão de administrador | Parte 3 |

## Autenticação e autorização

A API utiliza sessões para manter os usuários autenticados.

- As consultas de times e modalidades são públicas.
- O cadastro e a edição de times exigem autenticação.
- A exclusão de times exige papel de administrador.
- As senhas são armazenadas com criptografia utilizando bcrypt.