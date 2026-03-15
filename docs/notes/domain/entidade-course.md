# Entidade: Course

## Resumo

Representa um curso ou treinamento disponível para acompanhamento no sistema.

## Regras

- Deve possuir nome.
- Pode possuir descrição.
- Deve possuir carga horária.
- Pode pertencer a um evento.
- Deve possuir status de ativo ou inativo.
- Pode ter inscrições e conclusões associadas.

## Campos candidatos

- `id`
- `name`
- `description`
- `workloadHours`
- `isActive`
- `eventId`

## Relaciona com

- [[Entidade: Event]]
- [[Entidade: CourseEnrollment]]
- [[Entidade: CourseCompletion]]

## Desdobra em

- cadastro de curso
- visualização de funcionários por curso

## Status

Rascunho
