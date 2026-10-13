# Arquitetura do website

## Princípios

- O site deve explicar a ideia de forma clara e humana.
- O site não deve recolher dados pessoais reais durante a candidatura.
- A página inicial deve poder ser compreendida em menos de um minuto.
- O design deve ser acessível a pessoas mais velhas, mesmo sendo inicialmente um protótipo.
- O protótipo não deve prometer serviços de saúde, emergência ou disponibilidade contínua.

## Rotas recomendadas

| Rota | Objetivo | Estado inicial |
|---|---|---|
| `/` | Apresentar o EntreNós | Pública |
| `/como-funciona` | Explicar o percurso de apoio | Pública |
| `/seguranca` | Explicar regras e proteção | Pública |
| `/impacto` | Metas, ODS e indicadores | Pública |
| `/participar` | Explicar como jovens poderão participar | Pública, sem submissão real |
| `/pedir-apoio` | Explicar canais futuros de pedido de apoio | Pública, sem formulário ativo |
| `/demo` | Mostrar uma área de organização com dados fictícios | Demonstração clara |
| `/sobre` | Grupo, paróquia e contactos institucionais | Pública |

## Estrutura da página inicial

1. Barra de navegação
2. Secção principal com mensagem central
3. Problema: solidão e exclusão digital
4. Como funciona em quatro passos
5. Apoio humano + apoio digital
6. Metas do projeto-piloto
7. Segurança e acompanhamento
8. ODS e Objetivos Laudato Si
9. Chamada à participação futura
10. Rodapé

## Componentes Vue sugeridos

```text
src/
  components/
    AppHeader.vue
    AppFooter.vue
    HeroSection.vue
    SectionTitle.vue
    ProblemSection.vue
    HowItWorksSteps.vue
    SupportCards.vue
    PilotMetrics.vue
    SafetyHighlights.vue
    OdsGrid.vue
    CallToAction.vue
    DemoDisclaimer.vue
    DemoDashboard.vue
    EmptyState.vue
  views/
    HomeView.vue
    HowItWorksView.vue
    SafetyView.vue
    ImpactView.vue
    ParticipateView.vue
    RequestSupportView.vue
    DemoView.vue
    AboutView.vue
  data/
    siteContent.ts
    demoData.ts
  router/
    index.ts
  types/
    index.ts
```

## Navegação

- Início
- Como funciona
- Impacto
- Segurança
- Participar
- Sobre o projeto

A rota `/demo` não precisa de aparecer na navegação principal. Pode ser acedida por um botão discreto, por exemplo: **Ver demonstração**.

## Funcionalidades permitidas no protótipo

- Navegação entre páginas
- Animações leves
- Indicadores visuais
- Dados fictícios estáticos
- Simulação de estados de pedidos
- Botões sem submissão ou com `preventDefault`
- Formulários visuais desativados com nota explicativa

## Funcionalidades a evitar

- Autenticação real
- Base de dados com pessoas reais
- Upload de documentos
- Geolocalização
- Chat entre voluntários e pessoas idosas
- Marcação pública de visitas
- Contactos pessoais expostos
- Integrações com saúde ou emergências
- Algoritmos de seleção de pessoas vulneráveis
