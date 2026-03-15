# Regra: Transições de estados de task

## Resumo

O sistema deve controlar quais mudanças de estado de task são válidas.

## Regras

- `pending` pode ir para `inProgress`, `onHold` ou `cancelled`.
- `inProgress` pode ir para `onHold`, `completed` ou `cancelled`.
- `onHold` pode voltar para `pending` ou `inProgress`, e também pode ir para `cancelled`.
- `completed` é terminal.
- `cancelled` é terminal.

## Relaciona com

- [[Regra: Estados de task]]
- [[Entidade: Task]]

## Status

Rascunho
