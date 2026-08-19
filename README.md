# API Connect

## Objetivo

A **API Connect** é uma API REST desenvolvida como Produto Mínimo Viável (MVP) para gerenciamento de usuários. A aplicação permite realizar operações de cadastro, consulta, atualização e remoção de usuários por meio de requisições HTTP.

Foi desenvolvida como atividade prática do módulo 2 da disciplina de **Desenvolvimento Back-end**.

---

## Tecnologias Utilizadas

- **Node.js** - Runtime JavaScript para servidor
- **Express.js** - Framework web minimalista e flexível para Node.js
- **Nodemon** - Ferramenta de desenvolvimento para reinicialização automática do servidor
- **JavaScript (CommonJS)** - Linguagem de programação

### Versões

```json
{
  "express": "^5.2.1",
  "nodemon": "^3.1.14" (devDependencies)
}
```

---

## Estrutura do Projeto

```
api-connect/
├── src/
│   ├── app.js                    # Arquivo principal da aplicação
│   ├── controllers/
│   │   └── userController.js     # Lógica dos endpoints de usuários
│   ├── data/
│   │   └── users.js              # Armazenamento em memória dos usuários
│   ├── middleware/               # Middlewares customizados (futuro)
│   ├── models/                   # Modelos de dados (futuro)
│   ├── repositories/             # Camada de acesso a dados (futuro)
│   ├── routes/
│   │   └── userRoutes.js         # Definição das rotas
│   ├── services/                 # Lógica de negócio (futuro)
│   └── utils/                    # Utilitários e helpers (futuro)
├── package.json                  # Dependências e scripts do projeto
└── README.md                      # Este arquivo
```

### Descrição das Camadas

- **Controllers**: Controlam o fluxo de requisições e respostas HTTP
- **Routes**: Definem os endpoints e vinculam às funções controladoras
- **Data**: Armazenamento provisório em memória (sem persistência em banco de dados)

---

## Como Executar o Projeto

### Pré-requisitos

- Node.js (versão 14 ou superior)
- npm (gerenciador de pacotes do Node.js)

### Instalação

1. Clone o repositório:

```bash
git clone https://github.com/celiapaivab/api-connect-celia-bruno.git
```

Ou acesse o diretório do projeto:

```bash
cd api-connect
```

1. Instale as dependências:

```bash
npm install
```

### Executar o Servidor

```bash
node src/app.js
```

O servidor iniciará na porta **3000** e exibirá a mensagem:

```
Servidor rodando na porta 3000
```

---

## Endpoints

### Base URL

```
http://localhost:3000
```

### 1. Criar Usuário

**Endpoint:** `POST /users`

**Descrição:** Cria um novo usuário

**Request Body:**

```json
{
  "name": "João Silva",
  "email": "joao@example.com"
}
```

**Response (201 - Created):**

```json
{
  "data": {
    "id": 1,
    "name": "João Silva",
    "email": "joao@example.com"
  }
}
```

**Response (400 - Bad Request):**

```json
{
  "error": "Nome e e-mail são obrigatórios"
}
```

---

### 2. Listar Todos os Usuários

**Endpoint:** `GET /users`

**Descrição:** Retorna a lista de todos os usuários

**Response (200 - OK):**

```json
[
  {
    "id": 1,
    "name": "João Silva",
    "email": "joao@example.com"
  },
  {
    "id": 2,
    "name": "Maria Santos",
    "email": "maria@example.com"
  }
]
```

---

### 3. Obter Usuário por ID

**Endpoint:** `GET /users/:id`

**Descrição:** Retorna um usuário específico pelo ID

**Parâmetro:**

- `id` (path parameter) - ID do usuário

**Response (200 - OK):**

```json
{
  "id": 1,
  "name": "João Silva",
  "email": "joao@example.com"
}
```

**Response (404 - Not Found):**

```json
{
  "message": "Usuário não encontrado"
}
```

---

### 4. Atualizar Usuário

**Endpoint:** `PUT /users/:id`

**Descrição:** Atualiza os dados de um usuário existente

**Parâmetro:**

- `id` (path parameter) - ID do usuário

**Request Body:**

```json
{
  "name": "João Silva Atualizado",
  "email": "joao.novo@example.com"
}
```

**Response (200 - OK):**

```json
{
  "id": 1,
  "name": "João Silva Atualizado",
  "email": "joao.novo@example.com"
}
```

**Response (404 - Not Found):**

```json
{
  "message": "Usuário não encontrado"
}
```

---

### 5. Deletar Usuário

**Endpoint:** `DELETE /users/:id`

**Descrição:** Remove um usuário da aplicação

**Parâmetro:**

- `id` (path parameter) - ID do usuário

**Response (204 - No Content)**
Sem corpo de resposta

**Response (404 - Not Found):**

```json
{
  "message": "Usuário não encontrado"
}
```

---

## Códigos de Status HTTP

| Código | Descrição                                                      |
| ------ | -------------------------------------------------------------- |
| 200    | OK - Requisição bem-sucedida                                   |
| 201    | Created - Recurso criado com sucesso                           |
| 204    | No Content - Requisição bem-sucedida, sem conteúdo na resposta |
| 400    | Bad Request - Requisição inválida ou dados faltando            |
| 404    | Not Found - Usuário não encontrado                             |

---

## Armazenamento de Dados

Atualmente, a aplicação utiliza armazenamento em memória (array JavaScript), o que significa que:

- Os dados são perdidos quando o servidor é reiniciado
- Ideal para desenvolvimento e testes

---

## Fluxo da Aplicação

```
Requisição HTTP
      ↓
Routes (userRoutes.js)
      ↓
Controllers (userController.js)
      ↓
Data Layer (users.js)
      ↓
Resposta HTTP
```

---

## Autor

Desenvolvido como atividade prática de Desenvolvimento Back-end.

---
