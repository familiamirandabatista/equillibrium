# Equilibrium: Emoção e Repressão

## Visão Geral
Aplicativo web interativo para apresentação acadêmica sobre análise comparativa do filme "Equilibrium" e a repressão emocional na cultura policial militar.

## Informações do Projeto

### Curso
- **Disciplina**: Relações Interpessoais
- **Instrutor**: Major PM Antonio Cosme
- **Instituição**: 2ª Cia, Turma Bravo, CFSD 2025 - 9º BEIC

### Equipe
- Al SD PM Mauro (27)
- Al SD PM Marlon (42)
- Al SD PM Couto (48)
- Al SD PM Márcio (49)
- Al SD PM Wellington (50)

## Estrutura do Projeto

### Frontend
- **Framework**: React + TypeScript
- **Roteamento**: Wouter
- **Animações**: Framer Motion
- **UI Components**: Shadcn UI + Radix UI
- **Estilização**: Tailwind CSS
- **Tema**: Paleta inspirada no filme Equilibrium (cinza/azul com acentos laranja)

### Backend
- **Server**: Express.js (minimalista, serve a aplicação React)
- **Armazenamento**: Não necessário (conteúdo estático)

## Seções da Apresentação

1. **Hero Section**
   - Título principal e identidade visual
   - Informações institucionais
   - Animação de entrada suave

2. **Seção da Equipe**
   - Cards para cada integrante
   - Layout responsivo em grid
   - Efeitos hover interativos

3. **Conceitos do Filme**
   - Cards expansíveis para Libria, Prozium e Repressão Emocional
   - Animações de expansão/colapso
   - Ícones ilustrativos

4. **Comparativo Lado a Lado**
   - Sociedade de Libria vs. Cultura Policial Militar
   - Layout em duas colunas
   - Destacando paralelos

5. **Análise Aprofundada**
   - Navegação por abas (A Repressão, As Incoerências, O Ciclo)
   - Conteúdo detalhado com citações
   - Cards e destaques visuais

6. **Conclusão**
   - Mensagem principal sobre equilíbrio emocional
   - Design centrado e impactante

## Features Implementados

- ✅ Design responsivo para apresentação em diferentes dispositivos
- ✅ Tema claro/escuro com toggle
- ✅ Animações suaves em scroll e interações
- ✅ Cards expansíveis com conteúdo detalhado
- ✅ Navegação por abas na seção de análise
- ✅ Paleta de cores inspirada no filme
- ✅ Tipografia profissional (Inter + JetBrains Mono)
- ✅ Acessibilidade com data-testid em elementos interativos

## Tecnologias e Bibliotecas

### Principais Dependências
- React 18
- TypeScript
- Framer Motion (animações)
- Wouter (roteamento)
- Tailwind CSS
- Shadcn UI Components
- Lucide React (ícones)

## Como Executar

```bash
npm run dev
```

O aplicativo estará disponível em http://localhost:5000

## Arquitetura de Cores

### Light Mode
- Background: Cinza claro azulado
- Primary: Azul profundo (#2563eb aproximadamente)
- Accent: Laranja vibrante (#f97316 aproximadamente)
- Cards: Branco com leve tom azulado

### Dark Mode
- Background: Cinza escuro azulado
- Primary: Azul mais claro
- Accent: Laranja suave
- Cards: Cinza escuro com contraste

## Design Guidelines

O projeto segue rigorosamente as diretrizes estabelecidas em `design_guidelines.md`, incluindo:
- Tipografia hierárquica clara
- Espaçamento consistente
- Componentes reutilizáveis
- Animações sutis e profissionais
- Acessibilidade em primeiro lugar

## Últimas Modificações

- **2025-11-17**: Criação do projeto completo com todas as seções
  - Implementação do tema Equilibrium
  - Criação de todas as seções interativas
  - Configuração de animações com Framer Motion
  - Setup de dark/light mode
