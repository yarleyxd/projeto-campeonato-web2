# Diagrama do Sistema — Campeonato Esportivo

## Entidade Principal (`times`) e Relacionamentos

```mermaid
erDiagram
    TIMES {
        int id
	int modalidade_id
        string nome
        string cidade
        int fundacao
        string tecnico
        boolean ativo
    }

    JOGADORES {
        int id
        int timeId
        string nome
    }

    PARTIDAS {
        int id
        int timeCasaId
        int timeForaId
    }

    MODALIDADES {

        int id
        
        string nome
    
    }

    TIMES ||--o{ JOGADORES : possui
    TIMES ||--o{ PARTIDAS : disputa
    MODALIDADES ||--o{ TIMES : possui