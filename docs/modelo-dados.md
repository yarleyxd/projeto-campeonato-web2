# Modelo de Dados

O projeto utiliza SQLite com a biblioteca `better-sqlite3`. O banco de dados está localizado em `backend/data/campeonato.db` e possui três tabelas: `modalidades`, `times` e `usuarios`.

## modalidades

Armazena as modalidades esportivas disponíveis no campeonato.

| Campo | Tipo | Regra |
|---|---|---|
| `id` | INTEGER | Chave primária, autoincremento |
| `nome` | TEXT | Obrigatório e único |

## times

Armazena os times cadastrados no sistema.

| Campo | Tipo | Regra |
|---|---|---|
| `id` | INTEGER | Chave primária, autoincremento |
| `nome` | TEXT | Obrigatório e único |
| `cidade` | TEXT | Obrigatório |
| `fundacao` | INTEGER | Obrigatório |
| `tecnico` | TEXT | Obrigatório |
| `ativo` | INTEGER | Obrigatório, aceita somente 0 ou 1 |
| `modalidade_id` | INTEGER | Obrigatório, chave estrangeira para `modalidades.id` |

## usuarios

Armazena os usuários cadastrados para autenticação e controle de acesso.

| Campo | Tipo | Regra |
|---|---|---|
| `id` | INTEGER | Chave primária, autoincremento |
| `email` | TEXT | Obrigatório e único, sem diferenciar maiúsculas de minúsculas |
| `senha_hash` | TEXT | Obrigatório, armazena a senha criptografada |
| `papel` | TEXT | Obrigatório, aceita `user` ou `admin`, padrão `user` |

## Relacionamentos

A tabela `times` possui o campo `modalidade_id`, que referencia o campo `id` da tabela `modalidades`.

A relação entre as tabelas é de um para muitos: uma modalidade pode estar associada a vários times, mas cada time pertence a uma única modalidade.

A tabela `usuarios` não possui relacionamento direto com as outras tabelas. Ela é utilizada para autenticação e controle de permissões.

## Integridade dos dados

- Todas as tabelas possuem chave primária.
- Os nomes das modalidades são únicos.
- Os nomes dos times possuem restrição de unicidade.
- Os e-mails dos usuários são únicos, sem diferenciação entre maiúsculas e minúsculas.
- A chave estrangeira impede que um time seja associado a uma modalidade inexistente.
- O campo `ativo` aceita somente os valores `0` e `1`.
- O campo `pap