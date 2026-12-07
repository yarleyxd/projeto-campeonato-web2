
# Diagrama das entidades

Este diagrama representa as entidades do sistema de gerenciamento de campeonato e seus relacionamentos, desenvolvido ao longo das Partes 1, 2 e 3.

```mermaid
erDiagram
    MODALIDADES ||--o{ TIMES : possui

    TIMES {
        int id
        string nome
        string cidade
        int fundacao
        string tecnico
        boolean ativo
        int modalidade_id
    }

    MODALIDADES {
        int id
        string nome
    }

    USUARIOS {
        int id
        string email
        string senha_hash
        string papel
    }
```

## Como ler

- Cada bloco com `{ }` representa uma entidade, e cada linha dentro dele representa um campo.
- O tipo do campo aparece antes do nome, como `int`, `string` e `boolean`.
- A linha `MODALIDADES ||--o{ TIMES : possui` significa que uma modalidade pode possuir vários times, enquanto cada time pertence a uma modalidade.
- A tabela `usuarios` representa os usuários responsáveis pelo acesso ao sistema e não possui relacionamento direto com `times` ou `modalidades`.

## Entidades planejadas

| Entidade | Para que serve | Parte prevista |
|---|---|---|
| `times` | Armazenar os times do campeonato | Parte 1 |
| `modalidades` | Armazenar as modalidades esportivas | Parte 2 |
| `usuarios` | Armazenar os usuários que fazem login no sistema | Parte 3 |