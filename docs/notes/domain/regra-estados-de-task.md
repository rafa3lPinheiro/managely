# Regra: Estados de task

## Resumo

Tasks precisam ter estados explícitos para representar seu ciclo de vida operacional.

## Regras

- Uma task nasce como `pending`.
- Uma task pode avançar para `inProgress`.
- Uma task pode ser colocada em `onHold`.
- Uma task pode ser concluída como `completed`.
- Uma task pode ser encerrada como `cancelled`.
- Estados finais não devem ser tratados como equivalentes.

## Estados candidatos

- `pending`
- `inProgress`
- `onHold`
- `completed`
- `cancelled`

## Relaciona com

- [[Entidade: Task]]
- [[Fluxo: Acompanhar progresso de task]]
- [[Regra: Alertas de prazo e atraso]]

## Desdobra em

- [[Regra: Transições de estados de task]]

## Status

Ativo
