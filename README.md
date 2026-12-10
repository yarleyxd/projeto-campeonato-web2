# Sistema de Gerenciamento de Campeonato

**Disciplina:** Desenvolvimento Web 2, IFCE campus Maranguape  
**Tema:** Campeonato Esportivo  
**Equipe:** Yarley, Italo e Vinícius

## Integrantes

| Nome | Responsabilidade principal |
|---|---|
| Yarley | Backend, banco de dados, API e seed |
| Italo | Backend |
| Vinícius | Backend, Frontend, integração, autenticação e documentação |

## Sobre o sistema

O sistema permite gerenciar times, consultar seus jogadores, cadastrar partidas, registrar resultados e consultar a classificação calculada pelo servidor. Também possui autenticação e controle de permissões para as operações de escrita.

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

Copie `backend/.env.example` para `backend/.env` e preencha as variáveis:

```env
PORT=3000
FRONTEND_ORIGIN=http://localhost:5500
SESSION_SECRET=sua_chave_de_sessao
SEED_ADMIN_PASSWORD=sua_senha_de_admin
SEED_USER_PASSWORD=sua_senha_de_usuario
```

O arquivo `backend/.env` é local e não deve ser enviado ao GitHub.

### Criar o banco e os dados de exemplo

Na pasta principal do projeto, execute uma vez:

```bash
npm run seed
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

O banco possui as tabelas `modalidades`, `times`, `jogadores`, `partidas` e `usuarios`. Os relacionamentos e campos estão descritos em [docs/modelo-dados.md](docs/modelo-dados.md).

## Autenticação e permissões

O sistema utiliza bcrypt para criptografar as senhas e express-session para gerenciar as sessões.

| Operação | Visitante | Usuário | Administrador |
|---|---|---|---|
| Consultar times | Permitido | Permitido | Permitido |
| Consultar modalidades | Permitido | Permitido | Permitido |
| Consultar jogadores, partidas e classificação | Permitido | Permitido | Permitido |
| Criar partidas e registrar resultados | Não permitido | Não permitido | Permitido |
| Cadastrar time | Não permitido | Permitido | Permitido |
| Editar time | Não permitido | Permitido | Permitido |
| Excluir time | Não permitido | Não permitido | Permitido |

## Dados de teste

O seed cria as contas `admin@campeonato.com` e `usuario@campeonato.com`. As senhas são definidas localmente pelas variáveis `SEED_ADMIN_PASSWORD` e `SEED_USER_PASSWORD` no arquivo `backend/.env`.

Para criar o banco e inserir os dados de exemplo, configure essas variáveis e execute `npm run seed`. O seed não substitui senhas de contas já existentes.

## Documentação

- [Endpoints da API](docs/api.md)
- [Diagrama das entidades](docs/diagrama.md)
- [Modelo de dados](docs/modelo-dados.md)
- [Testes realizados](docs/testes.md)

## Andamento do projeto

- [x] Parte 1: API CRUD em memória da entidade principal e página simples.
- [x] Parte 2: banco de dados SQLite, relacionamentos e demais entidades.
- [x] Parte 3: login, sessões e autorização por papel de usuário.
- [x] Fechamento: jogadores, partidas, resultados, classificação e regras de negócio.