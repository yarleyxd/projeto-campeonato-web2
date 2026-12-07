# Sistema de Gerenciamento de Campeonato

**Disciplina:** Desenvolvimento Web 2, IFCE campus Maranguape  
**Tema:** Gerenciamento de times e modalidades esportivas  
**Equipe:** [Número ou nome da equipe]

## Integrantes

| Nome | Responsabilidade principal |
|---|---|
| Yarley | Backend, banco de dados e seed |
| Italo | Backend, autenticação e API |
| Vinícius | Frontend, integração e documentação |

## Sobre o sistema

O sistema permite gerenciar times de um campeonato, mantendo informações como nome, cidade, ano de fundação, técnico, situação e modalidade esportiva. Também possui autenticação de usuários e controle de permissões para as operações de cadastro, edição e exclusão.

## Entidade principal desta parte

**Entidade:** `times`

| Campo | Tipo | Regras |
|---|---|---|
| `id` | Número | Chave primária, gerado automaticamente |
| `nome` | Texto | Obrigatório e único |
| `cidade` | Texto | Obrigatório |
| `fundacao` | Número | Obrigatório, ano entre 1800 e o ano atual |
| `tecnico` | Texto | Obrigatório |
| `ativo` | Booleano | Obrigatório, aceita verdadeiro ou falso |
| `modalidade_id` | Número | Obrigatório, chave estrangeira de `modalidades` |

## Como instalar e rodar

### Pré-requisitos

- Node.js instalado.
- Navegador atualizado.
- Live Server no VS Code.

### Instalação

Na pasta principal do projeto, execute:

```bash
npm install
```

### Configuração

Crie o arquivo `.env` dentro da pasta `backend`, com as variáveis necessárias:

```env
PORT=3000
FRONTEND_ORIGIN=http://localhost:5500
SESSION_SECRET=sua_chave_de_sessao
```

### Executar o backend

Na pasta principal do projeto:

```bash
npm run dev
```

O backend será iniciado na porta 3000.

### Executar o frontend

Abra `frontend/index.html` utilizando o Live Server.

Endereço utilizado durante o desenvolvimento:

`http://localhost:5500/frontend/index.html`

## Banco de dados

O projeto utiliza SQLite com a biblioteca `better-sqlite3`.

O arquivo do banco de dados fica em:

`backend/data/campeonato.db`

O banco possui três tabelas:

- `times`: informações dos times.
- `modalidades`: modalidades esportivas.
- `usuarios`: dados de autenticação e permissões.

## Autenticação e permissões

O sistema utiliza bcrypt para criptografar as senhas e express-session para gerenciar as sessões.

| Operação | Visitante | Usuário | Administrador |
|---|---|---|---|
| Consultar times | Permitido | Permitido | Permitido |
| Consultar modalidades | Permitido | Permitido | Permitido |
| Cadastrar time | Não permitido | Permitido | Permitido |
| Editar time | Não permitido | Permitido | Permitido |
| Excluir time | Não permitido | Não permitido | Permitido |

## Documentação

- [Endpoints da API](docs/api.md)
- [Diagrama das entidades](docs/diagrama.md)
- [Modelo de dados](docs/modelo-dados.md)

## Andamento do projeto

- [x] Parte 1: API CRUD em memória da entidade principal e página simples.
- [x] Parte 2: banco de dados SQLite, relacionamentos e demais entidades.
- [x] Parte 3: login, sessões e autorização por papel de usuário.