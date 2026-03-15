# Entidade: Task

## Resumo

Representa uma unidade de trabalho da rotina gerencial.

## Regras

- Deve possuir título obrigatório.
- Pode possuir descrição opcional.
- Deve possuir prioridade.
- Pode ter duração em horas ou em dias.
- Deve possuir data de vencimento calculável.
- Pode ser concluída.
- Pode ser cancelada.
- Pode estar vinculada a um padrão de recorrência.

## Campos candidatos

- `id`
- `title`
- `description`
- `priority`
- `status`
- `durationHours`
- `durationDays`
- `dueDate`
- `completedAt`
- `cancelledAt`
- `createdAt`
- `updatedAt`

## Relaciona com

- [[Entidade: RecurrencePattern]]
- [[Regra: Duração de task]]
- [[Regra: Recorrência de task]]
- [[Fluxo: Criar tarefa]]

## Desdobra em

- DTOs de criação e atualização de task
- casos de uso de listagem, conclusão e cancelamento

## Status

Rascunho
