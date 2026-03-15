# Entidade: CourseEnrollment

## Resumo

Representa a inscrição de um funcionário em um curso, distinta da conclusão.

## Regras

- Inscrição não deve ser confundida com conclusão.
- Deve associar um funcionário a um curso.
- Deve registrar a data da inscrição.
- Pode ser útil para eventos em que participação e conclusão são momentos diferentes.

## Campos candidatos

- `id`
- `courseId`
- `employeeId`
- `enrolledAt`

## Relaciona com

- [[Entidade: Course]]
- [[Entidade: Employee]]
- [[Entidade: CourseCompletion]]
- [[Regra: Inscrição e conclusão são conceitos distintos]]

## Status

Rascunho
