<script setup lang="ts">
import { RouterLink } from 'vue-router'
import {
  Users,
  Smartphone,
  Calendar,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Clock,
  Sparkles,
  MapPin,
  Heart,
  ChevronRight,
  CalendarClock,
  ArrowDownRight
} from 'lucide-vue-next'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import {
  OFFICIAL_PHASES,
  COMMUNITY_PARTNERS,
  OFFICIAL_SAFETY_RULES,
  SITE_INFO
} from '@/data/siteContent'

// 4 Entidades Parceiras Oficiais com os 12 Workshops
const partnerWorkshops = [
  {
    name: 'Associação Sermonde Cultural',
    role: 'Cultura, Memória & Tradição',
    badge: '3 Workshops',
    sessions: [
      'Sessão 1: Memórias e Histórias Antigas de Sermonde',
      'Sessão 2: Tradições, Provérbios e Ofícios Tradicionais',
      'Sessão 3: Gastronomia e Saberes da Nossa Terra'
    ],
    highlight: 'Cooperação com historiadores e dinamizadores culturais da terra.'
  },
  {
    name: 'Tenda do Encontro (Maranatha — IPSS)',
    role: 'Partilha Comunitária & Vivências',
    badge: '3 Workshops',
    sessions: [
      'Sessão 1: Roda de Conversa — O Valor de Cada História',
      'Sessão 2: Dinâmicas de Escuta e Acolhimento Mútuo',
      'Sessão 3: Expressão de Sentimentos e Bem-Estar Emocional'
    ],
    highlight: 'Experiência consolidada em acompanhamento humano e relacional.'
  },
  {
    name: 'Tuna Juvenil de Sermonde',
    role: 'Música, Cantares & Ritmo Tradicional',
    badge: '3 Workshops',
    sessions: [
      'Sessão 1: Cantares Tradicionais e Memórias Musicais',
      'Sessão 2: Experimentação Rítmica e Percussão Leve',
      'Sessão 3: Ensaio Aberto Intergeracional e Convívio'
    ],
    highlight: 'Juventude e tradição musical unidas no Centro Social.'
  },
  {
    name: 'Grupo de Jovens de Sermonde',
    role: 'Inclusão Digital no Telemóvel & Coordenação',
    badge: '3 Oficinas Práticas',
    sessions: [
      'Oficina 1: Chamadas, Contactos e Ajuste de Ecrã no Telemóvel',
      'Oficina 2: Fotografias, Galeria e Videochamadas com a Família',
      'Oficina 3: Mensagens de Voz e Dicas de Segurança Digital'
    ],
    highlight: 'Apoio paciente individualizado com os voluntários jovens.'
  }
]

// O que os workshops incluem vs Limites Estritos
const boundaries = {
  included: [
    '12 sessões com acolhimento caloroso no Centro Social de Sermonde',
    'Apoio prático e paciente no telemóvel do próprio participante sénior',
    'Atividades de música, partilha de histórias e cultura tradicional com parceiros',
    'Espaço acessível com plataforma elevatória e lugares sentados confortáveis'
  ],
  strictlyExcluded: [
    'Nunca realizamos visitas ou intervenções dentro do domicílio particular',
    'Nunca solicitamos nem manipulamos dinheiro, cartões bancários ou códigos PIN',
    'Não substituímos serviços de ação social, saúde, enfermagem ou cuidados continuados',
    'Não realizamos reparações técnicas invasivas nem configurações financeiras (ex.: MBWay)'
  ]
}
</script>

<template>
  <div class="space-y-16">
    <!-- Hero com Enquadramento Oficial -->
    <header class="bg-slate-50 border-b border-slate-200 py-12 md:py-16">
      <div class="content-wrap space-y-4">
        <div class="flex items-center gap-2 flex-wrap">
          <Badge variant="brand">Metodologia Oficial do Piloto</Badge>
          <Badge variant="secondary">12 Workshops Gratuitos</Badge>
          <Badge variant="outline">Centro Social de Sermonde</Badge>
        </div>
        
        <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
          Como funciona o EntreNós na prática
        </h1>
        
        <p class="text-base sm:text-lg text-slate-600 max-w-3xl leading-relaxed">
          O projeto junta quatro entidades locais de Sermonde no Centro Social para dinamizar 12 sessões comunitárias gratuitas, combinando cultura, música, memórias e apoio no telemóvel ao longo de 3 meses.
        </p>

        <!-- Indicadores Rápidos -->
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
          <div class="p-4 rounded-xl bg-white border border-slate-200/80 shadow-2xs">
            <span class="block text-2xl font-black text-violet-950 font-mono">12</span>
            <span class="text-xs text-slate-600 font-medium">Workshops no Total</span>
          </div>
          <div class="p-4 rounded-xl bg-white border border-slate-200/80 shadow-2xs">
            <span class="block text-2xl font-black text-violet-950 font-mono">3 Meses</span>
            <span class="text-xs text-slate-600 font-medium">Duração do Piloto</span>
          </div>
          <div class="p-4 rounded-xl bg-white border border-slate-200/80 shadow-2xs">
            <span class="block text-2xl font-black text-violet-950 font-mono">4</span>
            <span class="text-xs text-slate-600 font-medium">Entidades Dinamizadoras</span>
          </div>
          <div class="p-4 rounded-xl bg-white border border-slate-200/80 shadow-2xs">
            <span class="block text-2xl font-black text-violet-950 font-mono">100%</span>
            <span class="text-xs text-slate-600 font-medium">Gratuito e Acessível</span>
          </div>
        </div>
      </div>
    </header>

    <div class="py-8 md:py-12">
      <div class="content-wrap space-y-16">

        <!-- BLOCO 1: As 4 Entidades Parceiras e os 12 Workshops -->
        <section aria-labelledby="partners-grid-heading" class="space-y-8">
          <div class="max-w-3xl space-y-2">
            <Badge variant="brand">Cooperação Comunitária</Badge>
            <h2 id="partners-grid-heading" class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Os 12 Workshops e as 4 Entidades Dinamizadoras
            </h2>
            <p class="text-slate-600 text-sm sm:text-base leading-relaxed">
              Cada entidade parceira dinamiza 3 sessões temáticas no Centro Social de Sermonde, assegurando diversidade de vivências e acolhimento humano.
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card
              v-for="(item, idx) in partnerWorkshops"
              :key="idx"
              class="border-slate-200 hover:border-violet-300 transition-all flex flex-col justify-between"
            >
              <CardHeader class="p-6 pb-3 space-y-2">
                <div class="flex items-center justify-between gap-2 flex-wrap">
                  <Badge variant="secondary" class="font-mono text-xs font-bold text-violet-900">
                    {{ item.badge }}
                  </Badge>
                  <span class="text-2xs uppercase tracking-wider text-slate-600 font-semibold">Sermonde</span>
                </div>
                <CardTitle class="text-lg font-bold text-slate-900">{{ item.name }}</CardTitle>
                <CardDescription class="text-sm font-medium text-violet-800">
                  {{ item.role }}
                </CardDescription>
              </CardHeader>

              <CardContent class="p-6 pt-0 space-y-4">
                <ul class="space-y-2 text-xs sm:text-sm text-slate-700">
                  <li
                    v-for="(session, sIdx) in item.sessions"
                    :key="sIdx"
                    class="flex items-start gap-2"
                  >
                    <CheckCircle2 :size="15" class="text-violet-900 shrink-0 mt-0.5" />
                    <span>{{ session }}</span>
                  </li>
                </ul>

                <div class="p-3 rounded-lg bg-slate-50 border border-slate-200/80 text-xs text-slate-600">
                  <span class="font-semibold text-slate-800">Destaque:</span> {{ item.highlight }}
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <Separator />

        <!-- BLOCO 2: As 4 Fases de Implementação (Planeamento em Escada) -->
        <section aria-labelledby="phases-heading" class="space-y-8">
          <div class="max-w-3xl space-y-2">
            <Badge variant="brand">Cronograma Operacional</Badge>
            <h2 id="phases-heading" class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              As 4 Fases de Implementação do Piloto
            </h2>
            <p class="text-slate-600 text-sm sm:text-base leading-relaxed">
              Planeamento estruturado em escada, desde a preparação institucional até à entrega do Kit EntreNós de sustentabilidade.
            </p>
          </div>

          <!-- Barra de Visão Geral dos Degraus (Timeline Horizontal Rápida) -->
          <div class="hidden lg:grid grid-cols-4 gap-3 p-3 rounded-2xl bg-slate-100/80 border border-slate-200/80">
            <div
              v-for="(phase, idx) in OFFICIAL_PHASES"
              :key="idx"
              class="flex items-center gap-2.5 p-2 rounded-xl bg-white border border-slate-200/60 shadow-2xs text-xs"
            >
              <span class="w-6 h-6 rounded-md bg-violet-950 text-white font-mono font-bold flex items-center justify-center text-3xs shrink-0">
                {{ phase.number }}
              </span>
              <div class="min-w-0">
                <span class="font-bold text-slate-900 block truncate">{{ phase.timing }}</span>
                <span class="text-3xs text-slate-600 truncate block">{{ phase.badge }}</span>
              </div>
            </div>
          </div>

          <!-- Planeamento em Escada (Stepped Planning Staircase) -->
          <div class="relative space-y-6 pt-2">
            <div
              v-for="(phase, idx) in OFFICIAL_PHASES"
              :key="idx"
              class="relative transition-all duration-300"
              :class="[
                idx === 0 ? 'md:ml-0' : '',
                idx === 1 ? 'md:ml-8 lg:ml-12' : '',
                idx === 2 ? 'md:ml-16 lg:ml-24' : '',
                idx === 3 ? 'md:ml-24 lg:ml-36' : ''
              ]"
            >
              <!-- Indicador de Descida em Degrau (Desktop) -->
              <div
                v-if="idx > 0"
                class="hidden md:flex items-center gap-2 -mt-3 mb-2 text-violet-800 text-xs font-mono font-bold select-none"
                aria-hidden="true"
              >
                <ArrowDownRight :size="16" class="text-violet-700 animate-pulse" />
                <span class="tracking-wide">Degrau 0{{ idx + 1 }} &middot; Transição de Fase</span>
              </div>

              <!-- Cartão de Degrau -->
              <div class="p-6 sm:p-7 rounded-2xl bg-white border-2 border-slate-200/90 hover:border-violet-400 shadow-xs hover:shadow-md transition-all space-y-4">
                <div class="flex items-start justify-between gap-4 flex-wrap">
                  <div class="flex items-center gap-3">
                    <span class="w-9 h-9 rounded-xl bg-violet-950 text-white font-mono font-bold flex items-center justify-center text-sm shadow-xs shrink-0">
                      {{ phase.number }}
                    </span>
                    <div>
                      <div class="flex items-center gap-2">
                        <span class="text-xs font-mono font-bold text-violet-900 bg-violet-100 px-2 py-0.5 rounded-md">
                          {{ phase.timing }}
                        </span>
                        <span class="text-2xs font-bold uppercase tracking-wider text-slate-600">Fase {{ phase.number }}</span>
                      </div>
                      <h3 class="text-lg sm:text-xl font-bold text-slate-900 mt-1">
                        {{ phase.title }}
                      </h3>
                    </div>
                  </div>
                  <Badge variant="outline" class="border-violet-200 text-violet-900 font-semibold bg-violet-50/50">
                    {{ phase.badge }}
                  </Badge>
                </div>

                <p class="text-slate-600 text-sm sm:text-base leading-relaxed">
                  {{ phase.description }}
                </p>

                <div class="pt-2 border-t border-slate-100">
                  <span class="text-xs font-bold text-slate-700 block mb-2">Entregas e Ações Destaque:</span>
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600">
                    <div
                      v-for="(detail, dIdx) in phase.details"
                      :key="dIdx"
                      class="flex items-start gap-2 bg-slate-50 p-2.5 rounded-lg border border-slate-100"
                    >
                      <CheckCircle2 :size="14" class="text-violet-900 shrink-0 mt-0.5" />
                      <span>{{ detail }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Separator />

        <!-- BLOCO 3: Âmbito de Intervenção e Linhas Vermelhas -->
        <section aria-labelledby="scope-heading" class="space-y-8">
          <div class="max-w-3xl space-y-2">
            <Badge variant="brand">Salvaguarda e Ética</Badge>
            <h2 id="scope-heading" class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              O que fazemos e quais são as nossas linhas vermelhas
            </h2>
            <p class="text-slate-600 text-sm sm:text-base leading-relaxed">
              Para total transparência e tranquilidade dos seniores e das suas famílias, definimos claramente o âmbito de ação das nossas sessões no Centro Social de Sermonde.
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <!-- O que os Workshops Incluem -->
            <div class="p-6 sm:p-8 rounded-2xl bg-emerald-50/60 border border-emerald-200 space-y-4">
              <div class="flex items-center gap-2">
                <CheckCircle2 :size="20" class="text-emerald-800" />
                <h3 class="text-lg font-bold text-emerald-950">
                  O que os Workshops Incluem
                </h3>
              </div>
              <ul class="space-y-3 text-xs sm:text-sm text-emerald-900">
                <li
                  v-for="(inc, idx) in boundaries.included"
                  :key="idx"
                  class="flex items-start gap-2.5"
                >
                  <span class="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0 mt-2"></span>
                  <span>{{ inc }}</span>
                </li>
              </ul>
            </div>

            <!-- Linhas Vermelhas / O que NÃO Fazemos -->
            <div class="p-6 sm:p-8 rounded-2xl bg-rose-50/60 border border-rose-200 space-y-4">
              <div class="flex items-center gap-2">
                <AlertTriangle :size="20" class="text-rose-800" />
                <h3 class="text-lg font-bold text-rose-950">
                  Linhas Vermelhas de Segurança
                </h3>
              </div>
              <ul class="space-y-3 text-xs sm:text-sm text-rose-900">
                <li
                  v-for="(exc, idx) in boundaries.strictlyExcluded"
                  :key="idx"
                  class="flex items-start gap-2.5"
                >
                  <span class="w-1.5 h-1.5 rounded-full bg-rose-600 shrink-0 mt-2"></span>
                  <span>{{ exc }}</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <!-- CTA Final para Participação -->
        <section class="p-8 sm:p-12 rounded-3xl bg-violet-950 text-white text-center space-y-6">
          <div class="max-w-2xl mx-auto space-y-3">
            <h2 class="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Quer fazer parte dos próximos workshops?
            </h2>
            <p class="text-violet-200 text-sm sm:text-base leading-relaxed">
              Seja como jovem voluntário com vontade de ensinar e aprender, ou como sénior interessado em conviver e aprender no telemóvel, as inscrições estão abertas.
            </p>
          </div>

          <div class="flex flex-wrap items-center justify-center gap-4">
            <RouterLink
              to="/participar"
              class="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-white hover:bg-violet-50 text-violet-950 font-extrabold text-sm sm:text-base shadow-md transition-all active:scale-95 cursor-pointer"
            >
              <span>Inscrever como Participante</span>
            </RouterLink>
            <RouterLink
              to="/participar?modo=apoio"
              class="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-violet-900/80 hover:bg-violet-900 text-white border-2 border-violet-300/80 font-bold text-sm sm:text-base shadow-sm transition-all active:scale-95 cursor-pointer"
            >
              <span>Sugerir um Familiar Sénior</span>
            </RouterLink>
          </div>
        </section>

      </div>
    </div>
  </div>
</template>
