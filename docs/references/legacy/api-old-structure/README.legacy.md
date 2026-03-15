# FlowLearn API - Backend RESTful

## 📖 Sobre o Projeto

API RESTful completa construída com NestJS para o sistema FlowLearn.
Fornece endpoints para gerenciamento de tarefas, cursos, funcionários,
equipes e conclusões de treinamentos.

## 🏗️ Arquitetura

A API segue os princípios SOLID e arquitetura modular do NestJS:

- **Controllers:** Gerenciam requisições HTTP e respostas
- **Services:** Contêm lógica de negócio
- **Repositories:** Abstraem acesso ao banco de dados via Prisma
- **DTOs:** Validação e transformação de dados com Zod
- **Guards:** Proteção de rotas e autorização
- **Interceptors:** Transformação de respostas e logging

## 🚀 Tecnologias

### Core

- **Framework:** NestJS 10
- **Runtime:** Node.js com Fastify (alta performance)
- **Linguagem:** TypeScript 5

### Banco de Dados

- **ORM:** Prisma 5
- **Database:** PostgreSQL
- **Migrations:** Prisma Migrate

### Validação e Segurança

- **Validação:** Zod (type-safe schemas)
- **Autenticação:** JWT (jsonwebtoken)
- **Hash:** bcrypt
- **CORS:** Configurável por ambiente

### Testes

- **Framework:** Jest
- **Coverage:** Unit + Integration tests
- **Mocking:** @golevelup/ts-jest

## 📡 Endpoints Principais

### Autenticação

- `POST /auth/register` - Criar conta
- `POST /auth/login` - Login e geração de JWT

### Tarefas

- `GET /tasks` - Listar tarefas (com filtros)
- `POST /tasks` - Criar tarefa
- `GET /tasks/:id` - Detalhes da tarefa
- `PATCH /tasks/:id` - Atualizar tarefa
- `DELETE /tasks/:id` - Remover tarefa

### Cursos

- `GET /courses` - Listar cursos
- `POST /courses` - Criar curso
- `GET /courses/:id/employees` - Funcionários que completaram

### Funcionários

- `GET /employees` - Listar funcionários
- `POST /employees` - Cadastrar funcionário
- `GET /employees/:id/courses` - Cursos completados

### Equipes

- `GET /teams` - Listar equipes
- `POST /teams` - Criar equipe
- `POST /teams/:id/members` - Adicionar membro

### Conclusões

- `POST /completions` - Registrar conclusão de curso
- `GET /completions` - Listar conclusões (com filtros)

## ✨ Features Implementadas

### Funcionalidades

- Autenticação JWT stateless
- CRUD completo para todas entidades
- Filtros e paginação
- Validação robusta de dados
- Tratamento centralizado de erros
- Logging estruturado

### Qualidade de Código

- Testes unitários (>80% coverage)
- Testes de integração
- TypeScript strict mode
- ESLint + Prettier
- Husky (pre-commit hooks)
- Conventional Commits

### Performance

- Fastify (2x mais rápido que Express)
- Índices otimizados no banco
- Query optimization com Prisma
- Caching strategies

## 🎓 Aprendizados

Projeto desenvolvido para dominar:

- Arquitetura de APIs enterprise com NestJS
- Design patterns (Dependency Injection, Repository, Factory)
- TDD (Test-Driven Development)
- Prisma ORM avançado (relations, transactions, migrations)
- Jest testing patterns e mocking strategies
- TypeScript avançado (generics, decorators, utility types)
- Fastify performance optimization
