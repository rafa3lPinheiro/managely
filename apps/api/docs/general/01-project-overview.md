# 📋 Managely - Visão Geral do Projeto

*Última Atualização: 28 de Dezembro de 2024*

## 1. Visão Geral

- **Nome do Projeto:** Managely
- **Tipo:** Sistema Full-Stack de Gestão de Tarefas e Treinamentos
- **Status:** Em Desenvolvimento

Este documento fornece o contexto de negócio, os problemas a serem resolvidos e os objetivos do sistema Managely.

## 2. Contexto e Problema

O Managely foi concebido para atender às necessidades de uma gerente de uma instituição de grande porte que enfrenta desafios no gerenciamento de suas responsabilidades diárias e no acompanhamento do desenvolvimento de sua equipe.

As principais dores identificadas são:

### Dor 1: Gestão de Tarefas Complexas
- Dificuldade em organizar um alto volume de tarefas com diferentes níveis de prioridade.
- Falta de um sistema para rastrear tarefas de curta (horas) e longa (dias) duração.
- Ausência de visibilidade clara sobre prazos, tarefas em andamento e tarefas atrasadas.
- Necessidade de recriar manualmente tarefas recorrentes (semanais, mensais, trimestrais), gerando trabalho repetitivo e risco de esquecimento.

### Dor 2: Controle de Treinamentos da Equipe
- A instituição oferece cursos de capacitação, mas o controle de quem participou e concluiu é manual e descentralizado.
- Dificuldade em organizar e acompanhar a participação em eventos de treinamento, como semanas de imersão.
- Falta de uma visão clara sobre o progresso do desenvolvimento profissional dos funcionários e das equipes.

## 3. Objetivos do Sistema

### Objetivo Principal
Criar uma **plataforma web integrada** que permita à gerente organizar suas tarefas diárias e acompanhar o progresso de treinamentos de sua equipe de forma centralizada, automatizada e eficiente.

### Objetivos Específicos

O sistema será dividido em dois módulos principais para atingir o objetivo principal:

#### Módulo de Tarefas
1.  **Organização:** Permitir a criação de tarefas com títulos, descrições e níveis de prioridade (Alta, Média, Baixa).
2.  **Flexibilidade:** Suportar a definição de duração de tarefas em horas ou dias, com cálculo automático de vencimento.
3.  **Rastreamento:** Oferecer alertas visuais sobre prazos próximos e um dashboard com a visão geral da produtividade (total de tarefas, concluídas, atrasadas).
4.  **Automação:** Implementar um sistema robusto de tarefas recorrentes (diárias, semanais, mensais, personalizadas) para eliminar a recriação manual.

#### Módulo de Treinamentos
1.  **Gestão:** Permitir o cadastro de cursos, funcionários e equipes.
2.  **Organização:** Agrupar cursos em "Eventos" (ex: "Semana de Imersão 2025").
3.  **Registro:** Registrar inscrições e conclusões de cursos para cada funcionário, diferenciando os dois status.
4.  **Visibilidade:** Fornecer relatórios e visualizações a partir de múltiplas perspectivas:
    - Os cursos que um funcionário completou.
    - Os funcionários que completaram um determinado curso.
    - Relatórios de participação e conclusão por evento.
