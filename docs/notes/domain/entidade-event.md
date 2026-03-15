# Entidade: Event

## Resumo

Representa um agrupador de cursos, como uma semana de imersão ou ciclo de capacitação.

## Regras

- Deve possuir nome.
- Pode possuir descrição.
- Deve possuir período de início e término.
- Pode agregar vários cursos.

## Campos candidatos

- `id`
- `name`
- `description`
- `startDate`
- `endDate`

## Relaciona com

- [[Entidade: Course]]
- [[Regra: Organização de cursos por evento]]

## Status

Rascunho
