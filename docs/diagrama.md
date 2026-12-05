
# Diagrama do Sistema — Campeonato Esportivo

## Entidades e Relacionamentos

O banco de dados possui três tabelas: `modalidades`, `times` e `usuarios`. As tabelas `modalidades` e `times` possuem relacionamento.

```mermaid
erDiagram
    MODALIDADES {
        int id PK
        string nome
    }

    TIMES {
        int id PK
        string nome
        string cidade
        int fundacao
        string tecnico
        boolean ativo
        int modalidade_id FK
    }

    USUARIOS {
        int id PK
        string email
        string senha_hash
        string papel
    }

    MODALIDADES ||--o{ TIMES : possui
```
