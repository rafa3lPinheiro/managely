# Fluxo: Login do MVP

## Resumo

Descreve o fluxo de entrada da usuária principal no sistema.

## Etapas

1. a usuária acessa a tela de login no `apps/web`
2. a usuária autentica com `Google OAuth`
3. o `Auth.js` recebe o e-mail autenticado
4. o sistema valida o e-mail contra a allowlist
5. se autorizado, o `Auth.js` cria a sessão `JWT`
6. o `apps/web` passa a considerar a usuária autenticada nas rotas protegidas

## Relaciona com

- [[Decisão: Auth.js no web e validação na API]]
- [[Entidade: User]]
- [[Regra: Allowlist de e-mail no MVP]]

## Status

Rascunho
