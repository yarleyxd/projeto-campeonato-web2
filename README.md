# Projeto Campeonato Web 2 - Campeonato Esportivo

Projeto desenvolvido na disciplina de Desenvolvimento Web II utilizando Node.js, Express e SQLite.

## Equipe

- Yarley - Backend
- Vinicius - Frontend
- Italo - Documentação

## Tecnologias

- Node.js
- Express
- SQLite
- Better-SQLite3

## Banco de Dados

### Tabela modalidades

- id
- nome

### Tabela times

- id
- nome
- cidade
- fundacao
- tecnico
- ativo
- modalidade_id

## Documentação

- docs/api.md
- docs/diagrama.md

## Instalação

```bash
git clone https://github.com/yarleyxd/projeto-campeonato-web2.git
cd projeto-campeonato-web2
npm install
npm run seed
node backend/server.js