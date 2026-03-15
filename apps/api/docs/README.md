# 📖 Organização da Documentação do Projeto Managely

Este diretório (`docs/`) centraliza toda a documentação do projeto Managely. O objetivo é manter um repositório de conhecimento claro, conciso e bem-estruturado para guiar o desenvolvimento, a manutenção e a integração de novos membros (incluindo agentes de IA).

## Estrutura de Diretórios

A documentação está organizada nos seguintes diretórios:

### 📄 `docs/general/`

Contém documentos que descrevem o projeto em um nível macro.

- **O quê:** Visão geral, objetivos de negócio, escopo, planejamento, metodologia e histórias de usuário.
- **Quando usar:** Para entender o "porquê" do projeto e o que ele busca resolver.

### 🔌 `docs/api/`

Contém a documentação técnica específica do backend (API).

- **O quê:** Arquitetura da API, descrição de endpoints, contratos de dados (DTOs), modelagem do banco de dados e estratégias de teste.
- **Quando usar:** Para guiar o desenvolvimento do backend, entender como consumir a API e alinhar com o frontend.

### 🤔 `docs/decisions/`

Armazena os **Registros de Decisão de Arquitetura** (Architecture Decision Records - ADRs).

- **O quê:** Cada arquivo neste diretório documenta uma decisão técnica importante que foi tomada, o contexto da decisão e suas consequências. Por exemplo: "Por que escolhemos Fastify em vez de Express?".
- **Quando usar:** Para compreender o histórico de decisões técnicas e evitar a rediscussão de tópicos já resolvidos.

## Como Contribuir

- **Mantenha a Simplicidade:** Escreva de forma clara e direta.
- **Use Markdown:** Todos os documentos devem ser escritos em Markdown (`.md`).
- **Seja Consistente:** Siga a estrutura de diretórios definida.
- **Atualize Sempre:** Se uma decisão ou implementação mudar, a documentação correspondente deve ser atualizada para refletir essa mudança. A documentação desatualizada é pior do que nenhuma documentação.
