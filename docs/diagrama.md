# Diagrama das entidades

O diagrama representa as entidades utilizadas no campeonato e seus relacionamentos.

```mermaid
erDiagram
    MODALIDADES ||--o{ TIMES : possui
    TIMES ||--o{ JOGADORES : possui
    TIMES ||--o{ PARTIDAS : participa

    MODALIDADES {
        int id PK
        string nome UK
    }
    TIMES {
        int id PK
        string nome UK
        string cidade
        int fundacao
        string tecnico
        boolean ativo
        int modalidade_id FK
    }
    JOGADORES {
        int id PK
        int timeId FK
        string nome
        int numero
        string posicao
    }
    PARTIDAS {
        int id PK
        int mandanteId FK
        int visitanteId FK
        int rodada
        date data
        int golsMandante
        int golsVisitante
        string status
    }
    USUARIOS {
        int id PK
        string email UK
        string senha_hash
        string papel
    }
```

## Relacionamentos

- Uma modalidade pode possuir vários times; cada time pertence a uma modalidade.
- Um time pode possuir vários jogadores; cada jogador pertence a um time.
- Um time pode participar de várias partidas, como mandante ou visitante.
- Usuários autenticam-se no sistema e possuem papel `user` ou `admin`; não possuem relacionamento direto com as entidades esportivas.
