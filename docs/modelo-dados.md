# Modelo de Dados

O projeto utiliza SQLite com `better-sqlite3`. O banco é criado automaticamente em `backend/data/campeonato.db`.

## modalidades
| Campo | Tipo | Regra |
|---|---|---|
| `id` | INTEGER | Chave primária, autoincremento |
| `nome` | TEXT | Obrigatório e único |

## times
| Campo | Tipo | Regra |
|---|---|---|
| `id` | INTEGER | Chave primária, autoincremento |
| `nome` | TEXT | Obrigatório e único |
| `cidade` | TEXT | Obrigatório |
| `fundacao` | INTEGER | Ano entre 1800 e o ano atual |
| `tecnico` | TEXT | Obrigatório |
| `ativo` | INTEGER | Obrigatório, 0 ou 1 |
| `modalidade_id` | INTEGER | Chave estrangeira para `modalidades.id` |

## jogadores
| Campo | Tipo | Regra |
|---|---|---|
| `id` | INTEGER | Chave primária, autoincremento |
| `timeId` | INTEGER | Obrigatório, chave estrangeira para `times.id` |
| `nome` | TEXT | Obrigatório |
| `numero` | INTEGER | Obrigatório; único dentro do mesmo time |
| `posicao` | TEXT | Obrigatório |

## partidas
| Campo | Tipo | Regra |
|---|---|---|
| `id` | INTEGER | Chave primária, autoincremento |
| `mandanteId` | INTEGER | Chave estrangeira para `times.id` |
| `visitanteId` | INTEGER | Chave estrangeira para `times.id`, diferente do mandante |
| `rodada` | INTEGER | Obrigatório e positivo |
| `data` | TEXT | Data no formato AAAA-MM-DD |
| `golsMandante` | INTEGER | Nulo enquanto agendada; inteiro não negativo após resultado |
| `golsVisitante` | INTEGER | Nulo enquanto agendada; inteiro não negativo após resultado |
| `status` | TEXT | `agendada` ou `finalizada` |

## usuarios
| Campo | Tipo | Regra |
|---|---|---|
| `id` | INTEGER | Chave primária, autoincremento |
| `email` | TEXT | Obrigatório e único sem diferenciar maiúsculas/minúsculas |
| `senha_hash` | TEXT | Hash da senha gerado com bcrypt |
| `papel` | TEXT | `user` ou `admin`; padrão `user` |

## Relacionamentos e integridade

- `modalidades` 1:N `times`.
- `times` 1:N `jogadores`.
- `times` participa de `partidas` pelos campos `mandanteId` e `visitanteId`.
- O número da camisa é único por time, garantido por índice único em `(timeId, numero)`.
- Um time com jogadores ou partidas não pode ser excluído.
- Uma partida não pode ter o mesmo time como mandante e visitante.
- O resultado de uma partida finalizada não pode ser registrado novamente.
