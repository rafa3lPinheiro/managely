# Regra: Allowlist de e-mail no MVP

## Resumo

O acesso inicial ao sistema deve ser restrito a contas de e-mail explicitamente autorizadas.

## Regras

- Fazer login com Google não implica acesso automático.
- O e-mail retornado pelo provider deve ser validado contra uma lista de autorizados.
- Apenas e-mails permitidos podem acessar as áreas protegidas do sistema.
- O modelo inicial pode ser simples e baseado em configuração.
- No futuro, a allowlist pode evoluir para persistência em banco.

## Relaciona com

- [[Decisão: Auth.js no web e validação na API]]
- [[Fluxo: Login do MVP]]

## Status

Ativo
