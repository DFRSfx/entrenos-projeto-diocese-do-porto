# Protótipo de demonstração

## Objetivo

A página `/demo` pode mostrar ao júri como uma futura ferramenta de organização poderia apoiar o projeto. Deve ser apresentada de forma muito clara como **demonstração com dados fictícios**.

## Aviso obrigatório

Colocar no topo da página:

> **Demonstração — dados fictícios**  
> Esta área exemplifica como uma futura ferramenta de organização poderá funcionar. Não contém dados reais, não permite inscrições e não representa uma plataforma operacional.

## Elementos do painel

### Indicadores

| Indicador | Valor fictício |
|---|---:|
| Pessoas acompanhadas | 8 / 10 |
| Jovens voluntários ativos | 12 / 15 |
| Momentos de contacto | 46 / 100 |
| Sessões digitais realizadas | 2 / 4 |
| Entidades envolvidas | 1 |

### Lista de atividades fictícias

| Dia | Atividade | Formato | Estado |
|---|---|---|---|
| Segunda-feira | Sessão “Primeiros passos no telemóvel” | Grupo | Agendada |
| Quarta-feira | Caminhada de proximidade | Grupo | Agendada |
| Sexta-feira | Chamada de acompanhamento | Acompanhada | Concluída |
| Sábado | Conversa e partilha de memórias | Grupo | Agendada |

Não utilizar nomes próprios, moradas, fotografias reais, datas específicas ou qualquer elemento que possa ser confundido com dados de pessoas reais.

## Estados de pedidos fictícios

Usar apenas categorias genéricas:

- Novo pedido
- Em validação pela entidade de referência
- Atividade proposta
- Acompanhamento em curso
- Concluído

## Dados TypeScript sugeridos

```ts
export type DemoStatus =
  | 'Novo pedido'
  | 'Em validação pela entidade de referência'
  | 'Atividade proposta'
  | 'Acompanhamento em curso'
  | 'Concluído'

export interface DemoMetric {
  label: string
  value: number
  target?: number
  suffix?: string
}

export interface DemoActivity {
  id: string
  weekday: string
  title: string
  format: 'Grupo' | 'Acompanhada'
  status: 'Agendada' | 'Concluída'
}
```

## Regra de comunicação

Nunca chamar a esta área “portal de idosos”, “gestão de casos” ou “sistema de vulnerabilidades”. Usar termos como:

- Organização de atividades
- Acompanhamento do projeto
- Indicadores do piloto
- Demonstração de funcionamento
