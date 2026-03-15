# Fluxo: Requisição autenticada para a API

## Resumo

Descreve como uma chamada autenticada do `apps/web` chega à `apps/api`.

## Etapas

1. a usuária autenticada dispara uma ação no `apps/web`
2. o `apps/web` envia a credencial necessária para a `apps/api`
3. a `apps/api` valida o token ou sessão recebida
4. a `apps/api` autoriza ou rejeita a operação
5. a regra de negócio é executada apenas após validação

## Relaciona com

- [[Decisão: Auth.js no web e validação na API]]
- [[Dúvida aberta: Escopo de autenticação]]

## Status

Rascunho
