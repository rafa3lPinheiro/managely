# Entidade: CourseCompletion

## Resumo

Representa a conclusão efetiva de um curso por um funcionário.

## Regras

- Deve associar funcionário e curso.
- Deve registrar a data de conclusão.
- Pode armazenar nota ou avaliação.
- Pode coexistir com o conceito de inscrição sem se confundir com ele.

## Campos candidatos

- `id`
- `courseId`
- `employeeId`
- `completedAt`
- `grade`

## Relaciona com

- [[Entidade: Course]]
- [[Entidade: Employee]]
- [[Entidade: CourseEnrollment]]
- [[Fluxo: Registrar conclusão individual]]
- [[Fluxo: Registrar conclusão em lote]]

## Status

Rascunho
