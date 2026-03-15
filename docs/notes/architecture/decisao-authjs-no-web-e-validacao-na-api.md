# Decisão: Auth.js no web e validação na API

## Resumo

No MVP, o `apps/web` será responsável pelo login e pela sessão com `Auth.js`. A `apps/api` em `Hono` validará a identidade recebida nas rotas protegidas, sem implementar autenticação completa própria.

## Regras

- `Auth.js` é a autoridade de login e sessão no `apps/web`.
- O provider preferido do MVP é `Google OAuth`.
- A estratégia de sessão preferida do MVP é `JWT`.
- O acesso inicial deve ser controlado por allowlist de e-mail.
- A `apps/api` deve validar o token ou sessão recebida.
- A lógica de negócio da API não deve depender de implementar autenticação própria completa no MVP.
- O modelo deve funcionar bem para o cenário inicial de uma usuária principal.

## Relaciona com

- [[Dúvida aberta: Escopo de autenticação]]
- [[Regra: Classificação inicial de escopo]]
- [[Regra: Allowlist de e-mail no MVP]]

## Desdobra em

- [[Fluxo: Login do MVP]]
- [[Fluxo: Requisição autenticada para a API]]
- [[Fluxo: Validar acesso por e-mail autorizado]]
- [[ADR 0002: Estratégia de autenticação do MVP]]

## Status

Ativo
