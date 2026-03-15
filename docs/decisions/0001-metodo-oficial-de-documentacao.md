# ADR 0001: Método oficial de documentação

## Status

Aceita

## Contexto

O projeto precisa de uma documentação que funcione bem para dois públicos distintos: pessoas e agentes de IA. Documentos longos e pouco estruturados aumentam o custo de contexto para IA, enquanto documentação puramente atômica pode dificultar leitura linear humana.

## Decisão

Adotar uma estratégia híbrida:

- `notes/` como fonte de verdade viva em formato atômico e encadeado
- `maps/` como navegação principal
- `decisions/` para decisões arquiteturais e de produto
- `narratives/` para documentos extensos e lineares
- `references/legacy/` para material histórico

## Consequências

- melhor consumo por IA
- melhor navegabilidade incremental
- menor risco de documentos extensos virarem fonte primária de verdade técnica
- necessidade de disciplina editorial para manter links e mapas atualizados
