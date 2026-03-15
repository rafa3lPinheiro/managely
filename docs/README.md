# Documentação do managely

Esta pasta concentra a documentação viva do projeto.

## Princípios

- `notes/` é a fonte de verdade operacional e arquitetural.
- Cada nota em `notes/` deve tratar uma ideia principal.
- As notas devem ser curtas, linkadas e com baixo custo de contexto para IA.
- `maps/` funciona como porta de entrada e navegação do conhecimento.
- `decisions/` registra decisões arquiteturais e de produto.
- `narratives/` existe para leitura humana mais extensa e linear.
- `references/legacy/` guarda material histórico que não deve ser tratado como verdade atual sem revisão.

## Estrutura

- `maps/`: mapas de navegação do conhecimento
- `notes/`: notas atômicas e encadeadas
- `decisions/`: ADRs
- `narratives/`: documentação narrativa para humanos
- `references/`: material de apoio e legado
- `templates/`: modelos para criação consistente de documentos

## Ordem de consulta recomendada

1. `maps/00-mapa-geral.md`
2. `maps/01-mapa-dominio.md`
3. `maps/02-mapa-arquitetura.md`
4. `maps/03-mapa-decisoes.md`
5. notas e decisões relacionadas

## Regras de edição

- Não misturar várias ideias centrais na mesma nota de `notes/`.
- Não usar documentos longos como fonte primária de verdade técnica.
- Sempre linkar notas relacionadas.
- Sempre registrar status, dependências e desdobramentos quando fizer sentido.
- Quando um documento antigo for reaproveitado, transformar o conteúdo em notas novas antes de tratá-lo como vigente.
