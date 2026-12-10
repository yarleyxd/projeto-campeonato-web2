# Testes e validação

Os testes de integração abaixo foram executados localmente com o servidor Express e o banco SQLite do projeto. Também foi adicionada uma suíte automatizada de verificações estruturais, executada com `npm test`. Os registros temporários criados durante os testes foram removidos.

## Resultado geral

- 48 verificações de API e integridade executadas em três rodadas de teste.
- 48 aprovadas.
- 0 falhas na rodada final.
- 4 testes automatizados de estrutura aprovados com `npm test`.
- Arquivos JavaScript verificados com `node --check`.

## Casos verificados

| Área | Verificações | Resultado |
|---|---|---|
| Inicialização e consultas | API raiz, times, modalidades, jogadores, partidas e classificação | Aprovado |
| Filtros | Filtro combinado de times, filtro por rodada e filtros inválidos | Aprovado |
| Times | ID inválido, time inexistente, nome duplicado, cadastro, consulta, edição e exclusão | Aprovado |
| Jogadores | Listagem por time e restrição de número de camisa repetido no mesmo time | Aprovado |
| Partidas | Cadastro, busca por ID, atualização PUT, PATCH de resultado e exclusão | Aprovado |
| Regras de partidas | Time contra si mesmo (400), data inválida (400), gols negativos (400), segundo resultado (409) e edição após finalização (409) | Aprovado |
| Exclusão de time | Time com jogadores ou partidas vinculados recusado (409) | Aprovado |
| Autenticação | Login de usuário e administrador, senha incorreta (401), senha curta (400), cadastro repetido (409) e logout | Aprovado |
| Autorização | Escrita sem login (401) e tentativa de operação de organizador por usuário comum (403) | Aprovado |
| HTTP | Respostas 200, 201 com `Location`, 204, 400, 401, 403, 404 e 409 | Aprovado |

## Limite da validação

A API e as regras de negócio foram exercitadas por requisições HTTP reais. Os arquivos do frontend foram verificados quanto à sintaxe e à presença dos elementos necessários; a validação visual final deve ser feita no navegador do ambiente de apresentação, com Live Server e o backend em execução.
