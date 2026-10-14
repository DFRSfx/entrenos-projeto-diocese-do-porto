<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import {
  Heart,
  CheckCircle2,
  XCircle,
  Clock,
  AlertTriangle,
  ChevronRight,
  ShieldCheck,
  FileText
} from 'lucide-vue-next'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'

const activeStep = ref(0)

// As 4 Fases Oficiais de Implementação (Página 4, Secção 9 do PDF Oficial)
const steps = [
  {
    num: '01',
    phase: 'Fase 1',
    title: 'Fase 1 — Preparação',
    timing: 'Arranque',
    badge: 'Preparação',
    summary:
      'Identificação da entidade parceira, definição do adulto de referência, criação das regras de segurança e recrutamento dos voluntários.',
    details: [
      'Identificação e colaboração com pelo menos uma instituição ou entidade local parceira',
      'Definição e nomeação do adulto de referência responsável pelo acompanhamento',
      'Criação e formalização das regras de segurança e proteção de menores e idosos',
      'Recrutamento e acolhimento dos jovens voluntários (preferencialmente 13 a 30 anos)'
    ]
  },
  {
    num: '02',
    phase: 'Fase 2',
    title: 'Fase 2 — Organização',
    timing: 'Estruturação',
    badge: 'Organização',
    summary:
      'Utilização de formulários simples, uma folha de acompanhamento com acesso restrito, contacto telefónico e uma agenda partilhada entre os responsáveis.',
    details: [
      'Recolha de pedidos de apoio online, por telefone ou presencialmente',
      'Utilização de formulários simples e inscrição de disponibilidade dos jovens',
      'Folha de acompanhamento com acesso restrito aos responsáveis pelo projeto',
      'Correspondência entre necessidades e voluntários, por proximidade e interesses',
      'Agenda partilhada entre os coordenadores para agendamento dos contactos'
    ]
  },
  {
    num: '03',
    phase: 'Fase 3',
    title: 'Fase 3 — Execução',
    timing: '3 Meses de Piloto',
    badge: 'Execução',
    summary:
      'Realização de visitas, chamadas, sessões digitais e atividades intergeracionais ao longo de três meses.',
    details: [
      'Visitas e companhia presencial (menores sempre em grupo, dupla ou com adulto)',
      'Chamadas telefónicas regulares de proximidade e acompanhamento',
      '4 sessões práticas de inclusão digital (telemóveis, chamadas, serviços e segurança)',
      'Caminhadas suaves e momentos de convívio intergeracional em Sermonde',
      'Acompanhamento contínuo dos primeiros contactos pela entidade parceira'
    ]
  },
  {
    num: '04',
    phase: 'Fase 4',
    title: 'Fase 4 — Avaliação',
    timing: 'Conclusão',
    badge: 'Avaliação & Kit',
    summary:
      'Aplicação de questionários simples, recolha de indicadores e preparação de um relatório com os resultados, melhorias futuras e Kit EntreNós.',
    details: [
      'Aplicação de questionários simples de bem-estar e ligação à comunidade',
      'Registo de indicadores (15 voluntários, 10 idosos, 100-120 contactos, 4 sessões)',
      'Avaliação da perceção sobre solidão, autonomia e ligação à comunidade',
      'Elaboração de relatório final com resultados e oportunidades de melhoria',
      'Preparação do Kit EntreNós para replicação por outras paróquias e comunidades'
    ]
  }
]

// Apoio Humano e Digital segundo as Secções 1, 2 e 3 do PDF Oficial
const whatWeDo = [
  {
    title: 'Apoio Humano: Visitas e Companhia',
    desc: 'Conversar, acompanhar, ouvir memórias e histórias, quebrando a solidão e criando relações mútuas de confiança.'
  },
  {
    title: 'Apoio Digital: Telemóveis e Serviços Online',
    desc: 'Ajuda prática a aprender a utilizar o telemóvel, fazer chamadas e videochamadas com a família e aceder a serviços.'
  },
  {
    title: 'Apoio Digital: Segurança Digital',
    desc: 'Orientação descomplicada para uma utilização segura e consciente dos equipamentos e serviços digitais.'
  },
  {
    title: 'Caminhadas e Atividades Intergeracionais',
    desc: 'Pequenos passeios locais e encontros comunitários que aproximam os jovens e os idosos de Sermonde.'
  }
]

// Limites Estritos de Intervenção segundo a Secção 2 e Secção 6 do PDF Oficial
const whatWeDoNot = [
  {
    title: 'Administração de Medicação ou Saúde',
    desc: 'Não é permitido aos voluntários administrar medicação nem realizar quaisquer procedimentos médicos ou de enfermagem.'
  },
  {
    title: 'Empréstimo ou Gestão de Dinheiro',
    desc: 'Não é permitido aos voluntários emprestar dinheiro, gerir contas bancárias ou ter acesso a valores dos idosos.'
  },
  {
    title: 'Visitas Individuais por Menores',
    desc: 'Menores de 18 anos não realizam visitas individuais, participando sempre em grupo, em dupla ou com adulto responsável.'
  },
  {
    title: 'Substituição de Respostas Profissionais',
    desc: 'O EntreNós responde à pobreza relacional e de acesso, sem substituir as respostas profissionais das instituições sociais.'
  }
]
</script>

<template>
  <div class="bg-white min-h-screen">
    
    <!-- Hero com Formato de Fases do PDF -->
    <header class="py-14 md:py-18 bg-slate-50 border-b border-slate-200">
      <div class="content-wrap space-y-8">
        <div class="max-w-3xl space-y-3">
          <Badge variant="brand">Secção 9 do PDF Oficial</Badge>
          <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            As 4 Fases de Implementação do Projeto.
          </h1>
          <p class="text-base sm:text-lg text-slate-600 leading-relaxed">
            Uma abordagem simples, progressiva e segura. O projeto-piloto não começa por uma aplicação complexa: começa por uma rede humana apoiada por formulários simples, folha de acompanhamento de acesso restrito e contacto próximo.
          </p>
        </div>

        <!-- Indicador de 4 Fases em Cards Shadcn -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 pt-2">
          <div
            v-for="(st, idx) in steps"
            :key="st.num"
            class="p-4 rounded-xl border transition-all cursor-pointer select-none"
            :class="activeStep === idx ? 'bg-violet-900 text-white border-violet-900 shadow-md ring-2 ring-violet-900 ring-offset-2' : 'bg-white text-slate-800 border-slate-200 hover:border-violet-300 hover:bg-slate-50/50'"
            @click="activeStep = idx"
          >
            <div class="flex items-center justify-between text-xs font-mono font-bold mb-1.5" :class="activeStep === idx ? 'text-violet-200' : 'text-slate-400'">
              <span>FASE {{ st.num }}</span>
              <span class="text-2xs font-sans font-semibold px-2 py-0.5 rounded" :class="activeStep === idx ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'">{{ st.timing }}</span>
            </div>
            <h4 class="text-sm font-bold leading-snug line-clamp-2" :class="activeStep === idx ? 'text-white' : 'text-slate-900'">
              {{ st.title }}
            </h4>
          </div>
        </div>
      </div>
    </header>

    <!-- Secção de Destaque da Fase Ativa (Card Shadcn) -->
    <section class="py-14 md:py-18 bg-white border-b border-slate-200">
      <div class="content-wrap max-w-5xl">
        <Card class="border-slate-300 shadow-sm bg-white">
          <CardHeader class="p-6 sm:p-8 pb-4">
            <div class="flex items-center justify-between flex-wrap gap-2">
              <div class="flex items-center gap-2">
                <Badge variant="brand" class="font-mono text-xs">Fase {{ steps[activeStep].num }}</Badge>
                <Badge variant="secondary">{{ steps[activeStep].badge }}</Badge>
              </div>
              <span class="text-xs font-semibold text-slate-500 flex items-center gap-1.5">
                <Clock :size="14" />
                <span>{{ steps[activeStep].timing }}</span>
              </span>
            </div>

            <CardTitle class="text-2xl sm:text-3xl font-extrabold text-slate-900 pt-2">
              {{ steps[activeStep].title }}
            </CardTitle>
            <CardDescription class="text-base text-slate-600 mt-2">
              {{ steps[activeStep].summary }}
            </CardDescription>
          </CardHeader>

          <Separator />

          <CardContent class="p-6 sm:p-8 py-6 space-y-4">
            <h4 class="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Ações e procedimentos formais desta fase (PDF):
            </h4>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div
                v-for="(pt, pIdx) in steps[activeStep].details"
                :key="pIdx"
                class="flex items-start gap-3 p-3 rounded-lg bg-slate-50 border border-slate-100 text-sm text-slate-700"
              >
                <CheckCircle2 :size="18" class="text-violet-900 shrink-0 mt-0.5" />
                <span>{{ pt }}</span>
              </div>
            </div>
          </CardContent>

          <Separator />

          <CardFooter class="p-6 sm:p-8 pt-4 flex items-center justify-between">
            <Button
              type="button"
              variant="outline"
              size="sm"
              :disabled="activeStep === 0"
              @click="activeStep = Math.max(0, activeStep - 1)"
            >
              Fase Anterior
            </Button>

            <span class="text-xs font-semibold text-slate-400">
              Fase {{ activeStep + 1 }} de {{ steps.length }}
            </span>

            <Button
              type="button"
              variant="default"
              size="sm"
              class="bg-violet-900 hover:bg-violet-950 text-white font-semibold"
              :disabled="activeStep === steps.length - 1"
              @click="activeStep = Math.min(steps.length - 1, activeStep + 1)"
            >
              <span>Próxima Fase</span>
              <ChevronRight :size="14" />
            </Button>
          </CardFooter>
        </Card>
      </div>
    </section>

    <!-- Secção Limites de Atuação: O Que Fazemos vs Limites Formais (Shadcn Cards) -->
    <section class="py-16 md:py-20 bg-slate-50">
      <div class="content-wrap space-y-10">
        <div class="max-w-2xl">
          <Badge variant="outline" class="mb-2">Transparência e Limites (Secções 3 e 6 do PDF)</Badge>
          <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Apoio previsto e limites éticos da intervenção
          </h2>
          <p class="text-sm sm:text-base text-slate-600 mt-2">
            O EntreNós tem objetivos claros de proximidade relacional e literacia digital, com salvaguardas explícitas para voluntários e beneficiários.
          </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <!-- Coluna O Que Fazemos -->
          <Card class="border-emerald-200/80 shadow-xs bg-white">
            <CardHeader class="p-6 pb-4 flex flex-row items-center gap-4">
              <div class="p-3 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-100">
                <Heart :size="22" />
              </div>
              <div>
                <CardTitle class="text-lg font-bold text-slate-900">Apoio Previsto no Projeto</CardTitle>
                <CardDescription class="text-xs text-emerald-800">Apoio Humano e Apoio Digital (Secção 3)</CardDescription>
              </div>
            </CardHeader>
            <Separator />
            <CardContent class="p-6 space-y-4">
              <div v-for="item in whatWeDo" :key="item.title" class="flex items-start gap-3">
                <CheckCircle2 :size="18" class="text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h4 class="text-sm font-bold text-slate-900">{{ item.title }}</h4>
                  <p class="text-xs text-slate-600 mt-0.5 leading-relaxed">{{ item.desc }}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <!-- Coluna O Que NÃO Fazemos (Limites) -->
          <Card class="border-red-200/80 shadow-xs bg-white">
            <CardHeader class="p-6 pb-4 flex flex-row items-center gap-4">
              <div class="p-3 rounded-lg bg-red-50 text-red-700 border border-red-100">
                <AlertTriangle :size="22" />
              </div>
              <div>
                <CardTitle class="text-lg font-bold text-slate-900">Limites Rígidos de Intervenção</CardTitle>
                <CardDescription class="text-xs text-red-800">Salvaguardas e Regulamentos (Secção 6)</CardDescription>
              </div>
            </CardHeader>
            <Separator />
            <CardContent class="p-6 space-y-4">
              <div v-for="item in whatWeDoNot" :key="item.title" class="flex items-start gap-3">
                <XCircle :size="18" class="text-red-500 shrink-0 mt-0.5" />
                <div>
                  <h4 class="text-sm font-bold text-slate-900">{{ item.title }}</h4>
                  <p class="text-xs text-slate-600 mt-0.5 leading-relaxed">{{ item.desc }}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>

  </div>
</template>
