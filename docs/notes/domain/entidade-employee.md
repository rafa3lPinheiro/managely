# Entidade: Employee

## Resumo

Representa um funcionário da instituição acompanhado no módulo de treinamentos.

## Regras

- Deve possuir nome.
- Pode possuir e-mail.
- Pode possuir telefone.
- Deve possuir ao menos um vínculo organizacional válido, como cargo ou departamento.
- Pode participar de uma ou várias equipes.
- Pode possuir inscrições e conclusões de cursos.

## Campos candidatos

- `id`
- `name`
- `email`
- `phoneNumber`
- `role`
- `department`
- `hiredAt`

## Relaciona com

- [[Entidade: Team]]
- [[Entidade: CourseEnrollment]]
- [[Entidade: CourseCompletion]]

## Desdobra em

- cadastro de funcionário
- visualização de cursos por funcionário

## Status

Rascunho
