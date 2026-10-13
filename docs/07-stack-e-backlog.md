# Stack e backlog técnico

## Objetivo técnico

Criar um website demonstrativo em **Vue 3 + TypeScript** que seja rápido, responsivo, acessível e fácil de manter. A prioridade é a clareza da mensagem e não a complexidade técnica.

## Stack recomendada

| Área | Escolha recomendada |
|---|---|
| Framework | Vue 3 |
| Linguagem | TypeScript |
| Build tool | Vite |
| Router | Vue Router |
| Estilos | CSS modular, SCSS ou Tailwind CSS |
| Ícones | Lucide Vue Next |
| Dados | Ficheiros TypeScript estáticos em `src/data` |
| Formulários | Apenas UI demonstrativa; sem backend no piloto |
| Deploy | Cloudflare Pages, Netlify ou Vercel |

## Criação do projeto

```bash
npm create vue@latest entrenos
cd entrenos
npm install
npm install vue-router lucide-vue-next
npm run dev
```

No assistente de criação do Vue, selecionar:

- TypeScript: sim
- Vue Router: sim
- Pinia: não é necessário para a primeira versão
- Testes: opcional
- ESLint: sim
- Prettier: sim

## Estrutura recomendada

```text
entrenos/
  public/
    favicon.svg
  src/
    assets/
    components/
    data/
      demoData.ts
      siteContent.ts
    router/
      index.ts
    types/
      index.ts
    views/
      HomeView.vue
      HowItWorksView.vue
      SafetyView.vue
      ImpactView.vue
      ParticipateView.vue
      RequestSupportView.vue
      DemoView.vue
      AboutView.vue
    App.vue
    main.ts
  docs/
```

Copiar estes ficheiros Markdown para `docs/` dentro do repositório.

## Modelo de dados sugerido

```ts
export interface PilotMetric {
  label: string
  value: string
  description?: string
}

export interface NavigationItem {
  label: string
  to: string
}

export interface OdsItem {
  code: string
  title: string
  description: string
}
```

## Backlog por prioridade

### Prioridade 1 — indispensável para o vídeo

- Configurar Vue 3, TypeScript e router
- Criar página inicial completa
- Criar componentes reutilizáveis para títulos, cartões e métricas
- Adicionar página “Como funciona”
- Adicionar página “Segurança”
- Adicionar página “Impacto” com ODS
- Garantir design mobile-first
- Adicionar aviso de website demonstrativo
- Fazer deploy

### Prioridade 2 — reforça a demonstração

- Criar rota `/demo` com dados fictícios
- Criar página “Participar” com botão desativado
- Criar página “Pedir apoio” com canais explicados e sem formulário real
- Criar página “Sobre” com Grupo de Jovens de Sermonde e Paróquia de Sermonde
- Adicionar transições leves e respeitadoras de `prefers-reduced-motion`

### Prioridade 3 — apenas se houver tempo

- Tema escuro acessível
- Testes básicos de componentes
- Lighthouse e melhorias de desempenho
- PWA apenas como experiência técnica, sem prometer utilização operacional
- Página de Kit EntreNós para futura replicação

## Definition of Done

Antes de gravar o vídeo, confirmar:

- Não existem dados pessoais reais
- Não existem formulários que enviam dados
- Todas as rotas funcionam após refresh
- O site funciona em telemóvel
- O texto tem português europeu consistente
- O aviso de demonstração está visível onde necessário
- O site explica que não substitui emergência, saúde ou apoio social profissional
- Não há nomes de entidades parceiras não confirmadas
- Não há logótipos sem autorização
- Não há erros de consola

## Mensagem de commit sugerida

```text
feat: cria protótipo público do projeto EntreNós
```
