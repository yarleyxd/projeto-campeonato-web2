# Diagrama do Sistema — Campeonato Esportivo

## Entidades e Relacionamentos

O banco de dados possui duas tabelas relacionadas: `modalidades` e `times`.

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

    MODALIDADES ||--o{ TIMES : possui
```