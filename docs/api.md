# Documentação da API

Todas as respostas de erro utilizam JSON no formato `{ "erro": "mensagem" }`. As rotas de leitura de times, jogadores, modalidades, partidas e classificação são públicas. As rotas de escrita de times e as operações de criação e edição de jogadores exigem login; exclusão de times e operações de partidas exigem administrador (organizador).

## Times — `/api/times`
| Método | Caminho | O que faz | Status | Login |
|---|---|---|---|---|
| GET | `/api/times` | Lista times | 200, 400 | Não |
| GET | `/api/times/:id` | Busca time | 200, 400, 404 | Não |
| GET | `/api/times/:id/jogadores` | Lista jogadores do time | 200, 400, 404 | Não |
| POST | `/api/times/:id/jogadores` | Cadastra jogador no time | 201, 400, 401, 404, 409 | Sim |
| POST | `/api/times` | Cadastra time | 201, 400, 401, 409 | Sim |
| PUT | `/api/times/:id` | Atualiza todos os campos | 200, 400, 401, 404, 409 | Sim |
| DELETE | `/api/times/:id` | Exclui time sem vínculos | 204, 400, 401, 403, 404, 409 | Admin |

Filtros de `GET /api/times`: `cidade`, `modalidade`, `ativo` (0 ou 1) e `fundacaoMin`. Podem ser combinados. Exemplo: `/api/times?cidade=Fortaleza&modalidade=Futebol`.

## Modalidades — `/api/modalidades`
| Método | Caminho | O que faz | Status | Login |
|---|---|---|---|---|
| GET | `/api/modalidades` | Lista modalidades | 200 | Não |

## Jogadores
| Método | Caminho | O que faz | Status | Login |
|---|---|---|---|---|
| GET | `/api/times/:id/jogadores` | Lista jogadores ordenados pelo número | 200, 400, 404 | Não |
| POST | `/api/times/:id/jogadores` | Cadastra jogador no time; o número da camisa deve ser único dentro do time | 201, 400, 401, 404, 409 | Sim |
| PUT | `/api/times/:id/jogadores/:jogadorId` | Atualiza nome, número e posição do jogador | 200, 400, 401, 404, 409 | Sim |

## Partidas — `/api/partidas`
| Método | Caminho | O que faz | Status | Login |
|---|---|---|---|---|
| GET | `/api/partidas` | Lista partidas; aceita `rodada` e `status` | 200, 400 | Não |
| GET | `/api/partidas/:id` | Busca partida | 200, 400, 404 | Não |
| POST | `/api/partidas` | Cria partida agendada | 201, 400, 401, 403 | Admin |
| PUT | `/api/partidas/:id` | Atualiza partida ainda agendada | 200, 400, 401, 403, 404, 409 | Admin |
| PATCH | `/api/partidas/:id` | Registra resultado | 200, 400, 401, 403, 404, 409 | Admin |
| DELETE | `/api/partidas/:id` | Exclui partida | 204, 400, 401, 403, 404 | Admin |

Uma partida não pode colocar o mesmo time nos dois lados. O resultado exige gols inteiros não negativos e só pode ser registrado uma vez.

Exemplo de cadastro de jogador: `POST /api/times/1/jogadores` com `{ "nome": "João Silva", "numero": 10, "posicao": "Atacante" }`.

Exemplo de atualização: `PUT /api/times/1/jogadores/3` com `{ "nome": "João Silva", "numero": 11, "posicao": "Meio-campista" }`. O número deve continuar único dentro do time; ao atualizar, o próprio jogador não é considerado duplicidade.

Exemplo de criação de partida: `{ "mandanteId": 1, "visitanteId": 2, "rodada": 1, "data": "2026-12-20" }`.
Exemplo de PATCH: `{ "golsMandante": 2, "golsVisitante": 1 }`.

## Classificação — `/api/classificacao`
| Método | Caminho | O que faz | Status | Login |
|---|---|---|---|---|
| GET | `/api/classificacao` | Calcula classificação no servidor | 200 | Não |

Vitória vale 3 pontos, empate 1 e derrota 0. O primeiro critério de desempate é o saldo de gols.

## Autenticação — `/auth`
| Método | Caminho | O que faz | Status | Login |
|---|---|---|---|---|
| POST | `/auth/register` | Cadastra usuário comum | 201, 400, 409 | Não |
| POST | `/auth/login` | Inicia sessão | 200, 400, 401 | Não |
| GET | `/auth/me` | Consulta sessão atual | 200, 401 | Não |
| POST | `/auth/logout` | Encerra sessão | 204, 500 | Não |

As senhas são armazenadas com bcrypt. O cadastro público sempre cria papel `user`; somente contas administradoras previamente cadastradas podem realizar operações de organizador.
