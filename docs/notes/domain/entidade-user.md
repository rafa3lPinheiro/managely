# Entidade: User

## Resumo

Representa uma conta autenticável do sistema.

## Regras

- Deve possuir e-mail único.
- Deve possuir credencial de autenticação.
- Deve registrar datas de criação e atualização.
- O escopo inicial de uso ainda precisa ser confirmado, pois o sistema pode começar com uma única usuária principal.

## Campos candidatos

- `id`
- `email`
- `passwordHash`
- `createdAt`
- `updatedAt`

## Relaciona com

- [[Dúvida aberta: Escopo de autenticação]]
- [[Mapa do Domínio]]

## Status

Rascunho
