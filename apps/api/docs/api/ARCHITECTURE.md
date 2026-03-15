# 📖 Managely API - Arquitetura e Design

*Última Atualização: 28 de Dezembro de 2024*

## 1. Visão Geral

Este documento descreve a arquitetura técnica e as convenções para o desenvolvimento da API RESTful do **Managely**, um sistema de gestão de tarefas e treinamentos.

A API é construída com **NestJS**, seguindo sua arquitetura modular padrão para garantir um código organizado, escalável e de fácil manutenção.

## 2. Stack Tecnológica (Backend)

- **Framework:** NestJS 10
- **Runtime:** Node.js com Fastify (para alta performance)
- **Linguagem:** TypeScript 5
- **ORM:** Prisma 5
- **Banco de Dados:** PostgreSQL
- **Validação de Dados:** Zod (via `nestjs-zod`)
- **Autenticação:** JWT (com `@nestjs/jwt`)
- **Testes:** Jest e Supertest

## 3. Arquitetura e Estrutura de Módulos

O projeto segue a estrutura modular padrão do NestJS. Cada `feature` de negócio (ex: `tasks`, `courses`) é encapsulada em seu próprio módulo.

A estrutura de diretórios para um módulo (`feature-name`) deve ser:

```
src/
└── feature-name/
    ├── dto/
    │   ├── create-feature-name.dto.ts
    │   └── update-feature-name.dto.ts
    ├── entities/
    │   └── feature-name.entity.ts
    ├── feature-name.controller.ts
    ├── feature-name.module.ts
    ├── feature-name.service.ts
    └── feature-name.repository.ts
```

- **Controllers:** Responsáveis por receber as requisições HTTP, validar os dados de entrada (usando DTOs) e retornar as respostas. A lógica de negócio é delegada aos `Services`.
- **Services:** Contêm a lógica de negócio principal. Coordenam o fluxo de dados e interagem com os `Repositories`.
- **Repositories:** Abstraem o acesso ao banco de dados. Toda a comunicação com o Prisma ORM é feita aqui, permitindo isolar a lógica de negócio das queries de banco.
- **DTOs (Data Transfer Objects):** Usados para validação de `payloads` de requisições (`body`, `params`, `query`) com Zod.
- **Entities:** Representam as estruturas de dados principais da feature (geralmente alinhadas com o schema do Prisma).

## 4. Modelagem de Dados (Prisma Schema)

O schema do Prisma é a fonte da verdade para a estrutura do banco de dados.

```prisma
// schema.prisma

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

// --- Módulo de Autenticação ---
model User {
  id        String   @id @default(uuid())
  email     String   @unique
  password  String
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

// --- Módulo de Tarefas ---
model Task {
  id                  String    @id @default(uuid())
  title               String
  description         String?
  priority            String    // "HIGH", "MEDIUM", "LOW"
  durationHours       Int?
  durationDays        Int?
  dueDate             DateTime
  completedAt         DateTime?
  recurrencePatternId String?
  recurrencePattern   RecurrencePattern? @relation(fields: [recurrencePatternId], references: [id])
  createdAt           DateTime  @default(now())
  updatedAt           DateTime  @updatedAt
}

model RecurrencePattern {
  id        String   @id @default(uuid())
  rule      String   // Ex: "RRULE:FREQ=WEEKLY;BYDAY=MO"
  startDate DateTime
  endDate   DateTime?
  tasks     Task[]
}

// --- Módulo de Treinamentos ---
model Course {
  id                String             @id @default(uuid())
  name              String
  description       String?
  workloadHours     Int
  isActive          Boolean            @default(true)
  eventId           String?
  event             Event?             @relation(fields: [eventId], references: [id])
  enrollments       CourseEnrollment[]
  completions       CourseCompletion[]
}

model Employee {
  id          String             @id @default(uuid())
  name        String
  email       String             @unique
  role        String
  teams       TeamMember[]
  completions CourseCompletion[]
}

model Team {
  id      String       @id @default(uuid())
  name    String
  members TeamMember[]
}

model TeamMember {
  employeeId String
  teamId     String
  employee   Employee @relation(fields: [employeeId], references: [id])
  team       Team     @relation(fields: [teamId], references: [id])

  @@id([employeeId, teamId])
}

model Event {
  id          String   @id @default(uuid())
  name        String
  description String?
  startDate   DateTime
  endDate     DateTime
  courses     Course[]
}

model CourseEnrollment {
  id         String   @id @default(uuid())
  courseId   String
  employeeId String
  course     Course   @relation(fields: [courseId], references: [id])
  // employee   Employee @relation(fields: [employeeId], references: [id]) // Relação será com Employee
  enrolledAt DateTime @default(now())
}

model CourseCompletion {
  id         String   @id @default(uuid())
  courseId   String
  employeeId String
  course     Course   @relation(fields: [courseId], references: [id])
  employee   Employee @relation(fields: [employeeId], references: [id])
  completedAt DateTime @default(now())
  grade      Float?
}
```

## 5. Endpoints da API (Roadmap Inicial)

A seguir, a lista de endpoints planejados para o MVP e sprints iniciais.

### Autenticação (`/auth`)
- `POST /auth/register`: Criar conta de usuário.
- `POST /auth/login`: Realizar login e obter token JWT.

### Tarefas (`/tasks`)
- `POST /tasks`: Criar uma nova tarefa.
- `GET /tasks`: Listar tarefas com filtros (prioridade, status).
- `GET /tasks/:id`: Obter detalhes de uma tarefa.
- `PATCH /tasks/:id`: Atualizar uma tarefa.
- `DELETE /tasks/:id`: Excluir uma tarefa.
- `POST /tasks/recurrence`: Criar uma tarefa recorrente.

### Cursos (`/courses`)
- `POST /courses`: Cadastrar um novo curso.
- `GET /courses`: Listar todos os cursos.
- `GET /courses/:id`: Obter detalhes de um curso.
- `GET /courses/:id/employees`: Listar funcionários que completaram o curso.

### Funcionários (`/employees`)
- `POST /employees`: Cadastrar um novo funcionário.
- `GET /employees`: Listar todos os funcionários.
- `GET /employees/:id/courses`: Listar cursos completados por um funcionário.

### Equipes (`/teams`)
- `POST /teams`: Criar uma nova equipe.
- `GET /teams`: Listar todas as equipes.
- `POST /teams/:id/members`: Adicionar um membro a uma equipe.

### Conclusões (`/completions`)
- `POST /completions`: Registrar a conclusão de um curso por um funcionário.
- `GET /completions`: Listar conclusões (com filtros por data, curso, etc.).

## 6. Estratégia de Testes

O objetivo é manter uma cobertura de testes **superior a 80%**.

- **Testes Unitários (Unit Tests):**
  - **Onde:** `*.spec.ts` junto aos arquivos de `Service`.
  - **Foco:** Testar a lógica de negócio nos `Services` de forma isolada, mockando suas dependências (como `Repositories`).
  - **Ferramentas:** Jest.

- **Testes de Integração (Integration Tests):**
  - **Onde:** `*.ispec.ts` (ou em uma pasta `test/`).
  - **Foco:** Testar o fluxo completo de uma requisição, envolvendo `Controller` -> `Service` -> `Repository` -> `Banco de Dados` (em ambiente de teste).
  - **Ferramentas:** Jest + Supertest.

## 7. Notas para Desenvolvimento (e Agentes de IA)

- **Priorize a simplicidade:** Evite over-engineering e bibliotecas desnecessárias.
- **Siga os princípios SOLID:** Mantenha a coesão e o baixo acoplamento entre os componentes.
- **Teste primeiro (TDD-like):** Escreva testes para a lógica de negócio antes ou durante a implementação.
- **Commits semânticos:** Utilize o padrão [Conventional Commits](https://www.conventionalcommits.org/) para organizar o histórico do Git.
- **Documente o código:** Comente apenas o "porquê" de lógicas complexas, não o "o quê". O código deve ser legível por si só.
