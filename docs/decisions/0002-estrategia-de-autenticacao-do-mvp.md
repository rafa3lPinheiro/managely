# ADR 0002: Estratégia de autenticação do MVP

## Status

Aceita

## Contexto

O `managely` começa com uma usuária principal e precisa de autenticação segura sem consumir tempo excessivo com infraestrutura própria de auth. O projeto usa `Next.js` no `apps/web` e `Hono` no `apps/api`, o que exige uma estratégia clara sobre onde a autenticação nasce e onde ela apenas é validada.

Criar autenticação do zero aumentaria esforço e risco em áreas como cookies, CSRF, sessão, invalidação, recuperação de conta e tratamento de bordas de segurança.

## Decisão

Adotar `Auth.js` no `apps/web` como autoridade de login e sessão no MVP.

O provider preferido do MVP será `Google OAuth`, com estratégia de sessão `JWT`.

O acesso inicial será controlado por `allowlist` de e-mail, para restringir o sistema a contas explicitamente autorizadas.

A `apps/api` em `Hono` não implementará autenticação própria completa no MVP. Ela deverá apenas validar o token ou a sessão recebida nas rotas protegidas.

## Consequências

- reduz risco de segurança em comparação com auth própria
- acelera o MVP
- aproveita a integração natural de `Auth.js` com `Next.js`
- evita implementar fluxo de senha próprio no início
- permite controle de acesso simples por e-mail autorizado
- mantém a `apps/api` mais simples e focada em regras de negócio
- exige um contrato claro entre `web` e `api` para transporte e validação da identidade autenticada
