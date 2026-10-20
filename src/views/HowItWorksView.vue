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
  FileText,
  MapPin,
  Calendar,
  ArrowRight,
  ArrowDownRight
} from 'lucide-vue-next'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { OFFICIAL_PHASES } from '@/data/siteContent'
import logoGjs from '@/assets/grupodejovens.png'

const activeStep = ref(0)
const steps = OFFICIAL_PHASES

// Distribuição dos 12 Workshops com Logótipos Oficiais e Pílulas Uniformes (Secção 3 do PDF)
const workshopsDistribution = [
  {
    entity: 'Associação Sermonde Cultural',
    shortName: 'Sermonde Cultural',
    logo: '/partners/associacao-sermonde-cultural.png',
    area: 'Cultura & Tradição',
    sessionsBadge: '3 Workshops',
    cadence: '1 sessão / mês',
    description: 'Workshops dedicados à cultura tradicional de Sermonde, instrumentos musicais, danças regionais e partilha viva de saberes locais.'
  },
  {
    entity: 'Tenda do Encontro (Maranatha — IPSS)',
    shortName: 'Tenda do Encontro',
    logo: '/partners/tenda-do-encontro-maranatha.png',
    area: 'Partilha & Vivências',
    sessionsBadge: '3 Workshops',
    cadence: '1 sessão / mês',
    description: 'Encontros de partilha de experiências de vida, escuta ativa, acolhimento comunitário e abertura a novas pontes de fraternidade social.'
  },
  {
    entity: 'Tuna Juvenil de Sermonde',
    shortName: 'Tuna Juvenil',
    logo: '/partners/tuna-juvenil-sermonde.jpg',
    area: 'Música & Ritmo',
    sessionsBadge: '3 Workshops',
    cadence: '1 sessão / mês',
    description: 'Sessões práticas de expressão musical, ritmo, canções tradicionais portuguesas e convívio sonoro intergeracional.'
  },
  {
    entity: 'Grupo de Jovens de Sermonde',
    shortName: 'Grupo de Jovens',
    logo: logoGjs,
    area: 'Inclusão Digital no Telemóvel',
    sessionsBadge: '3 Workshops',
    cadence: '1 sessão / mês',
    description: 'Mentoria jovem prática e descomplicada no telemóvel dos participantes (chamadas, WhatsApp com familiares e alertas de segurança).'
  }
]

// O que os workshops proporcionam (Secções 1 a 4 do PDF Oficial)
const whatWeDo = [
  {
    title: 'Workshops Culturais & Expressão',
    desc: 'Sessões dinâmicas de tradições locais, instrumentos e canções com a Associação Sermonde Cultural e a Tuna Juvenil.'
  },
  {
    title: 'Encontros de Vivências & Partilha',
    desc: 'Momentos comunitários de diálogo, escuta atenta e novas experiências com a Tenda do Encontro (Maranatha — IPSS).'
  },
  {
    title: 'Oficinas Mensais de Telemóvel',
    desc: 'Apoio paciente 1-para-1 sempre que possível para desbloquear o smartphone (chamadas, mensagens, fotos), sem jargão técnico.'
  },
  {
    title: 'Espaço Inclusivo e Acessível',
    desc: 'Atividades realizadas no Centro Social de Sermonde, com plataforma elevatória e capacidade adaptada ao conforto dos participantes.'
  }
]

// Limites Estritos de Intervenção (Secções 6, 9, 12, 13 e 14 do PDF Oficial)
const whatWeDoNot = [
  {
    title: 'Sem Movimentação de Dinheiro ou Compras',
    desc: 'Os jovens voluntários nunca acedem a contas bancárias, cartões, senhas, MBWay ou realizam qualquer transação financeira.'
  },
  {
    title: 'Sem Acesso Físico ou Instalação ao Domicílio',
    desc: 'Os voluntários não entram no domicílio dos participantes para intervenções privadas; as sessões decorrem no Centro Social.'
  },
  {
    title: 'Sem Intervenção Técnica Complexa ou Reparações',
    desc: 'Não se fazem reparações de hardware, desformatações profundas ou alterações técnicas que possam danificar os aparelhos.'
  },
  {
    title: 'Sem Custos ou Encargos para os Participantes',
    desc: 'Todos os 12 workshops são inteiramente gratuitos para os seniores e famílias de Sermonde, sem qualquer tipo de taxa.'
  }
]
</script>

<template>
  <div class="space-y-16">
    <!-- Hero da Metodologia com Contexto Claro -->
    <header class="bg-slate-50 border-b border-slate-200 py-12 md:py-16">
      <div class="content-wrap space-y-4">
        <div class="flex items-center gap-2 flex-wrap">
          <Badge variant="brand">Modelo Operacional</Badge>
          <Badge variant="secondary">12 Workshops Gratuitos</Badge>
          <Badge variant="outline">Centro Social de Sermonde</Badge>
        </div>
        
        <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
          Como funciona o EntreNós na prática.
        </h1>
        
        <p class="text-base sm:text-lg text-slate-600 max-w-3xl leading-relaxed">
          Estruturado em 12 workshops intergeracionais com quatro entidades locais, articulando música, tradições e inclusão digital no telemóvel ao longo de 3 meses.
        </p>

        <div class="pt-4 flex flex-wrap gap-4 items-center">
          <div class="flex items-center gap-2 text-xs sm:text-sm text-slate-600">
            <Clock :size="16" class="text-violet-900" />
            <span><strong>Duração:</strong> 3 Meses (Trimestre Piloto)</span>
          </div>
          <span class="text-slate-300 hidden sm:inline">|</span>
          <div class="flex items-center gap-2 text-xs sm:text-sm text-slate-600">
            <Calendar :size="16" class="text-violet-900" />
            <span><strong>Cadência:</strong> 4 Workshops por Mês</span>
          </div>
          <span class="text-slate-300 hidden sm:inline">|</span>
          <div class="flex items-center gap-2 text-xs sm:text-sm text-slate-600">
            <MapPin :size="16" class="text-violet-900" />
            <span><strong>Local:</strong> Centro Social de Sermonde</span>
          </div>
        </div>
      </div>
    </header>

    <!-- Conteúdo Principal: Distribuição dos 12 Workshops e 4 Fases -->
    <main class="py-14 md:py-20">
      <div class="content-wrap space-y-16">

        <!-- Bloco 1: Distribuição dos 12 Workshops pelas Entidades Parceiras -->
        <section aria-labelledby="distribution-heading" class="space-y-8">
          <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div class="max-w-2xl space-y-2">
              <Badge variant="brand">Plano das 12 Sessões · Trimestre Piloto</Badge>
              <h2 id="distribution-heading" class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Distribuição dos 12 Workshops pelas Entidades
              </h2>
              <p class="text-slate-600 text-sm sm:text-base leading-relaxed">
                4 sessões mensais durante 3 meses no Centro Social de Sermonde, distribuídas de forma equilibrada entre os parceiros locais e o Grupo de Jovens.
              </p>
            </div>
            
            <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-violet-50 border border-violet-200/80 text-violet-900 font-mono text-xs font-semibold shrink-0">
              <span class="w-2 h-2 rounded-full bg-violet-600 animate-pulse"></span>
              <span>4 Sessões / Mês · 3 Meses</span>
            </div>
          </div>

          <!-- Cards dos 4 Dinamizadores com Logótipos e Pílulas Padronizadas -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <article
              v-for="item in workshopsDistribution"
              :key="item.entity"
              class="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs hover:border-violet-300 hover:shadow-sm transition-all flex flex-col justify-between"
            >
              <div class="space-y-4">
                <!-- Top Row: Logo + Badges Padronizados -->
                <div class="flex items-start justify-between gap-3">
                  <div class="flex items-center gap-3">
                    <div class="w-12 h-12 rounded-xl border border-slate-200/80 bg-white p-1.5 flex items-center justify-center shrink-0 shadow-2xs">
                      <img
                        :src="item.logo"
                        :alt="item.entity"
                        class="w-full h-full object-contain"
                      />
                    </div>
                    <div>
                      <h3 class="text-base font-bold text-slate-900 leading-snug">
                        {{ item.shortName }}
                      </h3>
                      <span class="text-xs font-medium text-violet-900 block">
                        {{ item.area }}
                      </span>
                    </div>
                  </div>

                  <div class="flex flex-col items-end gap-1 shrink-0">
                    <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-2xs font-extrabold bg-violet-100 text-violet-900 font-mono">
                      {{ item.sessionsBadge }}
                    </span>
                    <span class="text-3xs font-mono text-slate-600 font-semibold uppercase tracking-wider">
                      {{ item.cadence }}
                    </span>
                  </div>
                </div>

                <!-- Descrição da Dinâmica -->
                <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {{ item.description }}
                </p>
              </div>

              <!-- Rodapé do Card -->
              <div class="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between text-2xs text-slate-600">
                <span class="font-medium">Centro Social de Sermonde</span>
                <span class="font-mono font-bold text-violet-900">Sessões Gratuitas</span>
              </div>
            </article>
          </div>

          <!-- Nota de Enquadramento Oficial -->
          <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-600 leading-relaxed">
            <span class="font-semibold text-slate-900">* Nota de Coordenação Local:</span>
            A colaboração das três entidades na dinamização está confirmada. A distribuição de uma sessão mensal por entidade é a proposta de referência sujeita a articulação de calendário e temas. As 3 sessões de telemóvel do Grupo de Jovens de Sermonde estão integradas no total de 12 workshops.
          </div>
        </section>

        <Separator />

        <!-- Bloco 2: As 4 Fases do Piloto em Escada de Planeamento -->
        <section aria-labelledby="steps-heading" class="space-y-10">
          <div class="max-w-3xl space-y-2">
            <div class="flex items-center gap-2 flex-wrap">
              <Badge variant="outline">Metodologia Oficial</Badge>
              <Badge variant="secondary">Planeamento em Escada</Badge>
            </div>
            <h2 id="steps-heading" class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              As 4 Fases de Implementação do Projeto-Piloto
            </h2>
            <p class="text-slate-600 text-sm sm:text-base leading-relaxed">
              Estrutura sequencial em escada concebida para assegurar rigor operacional, salvaguarda de participantes e avaliação contínua.
            </p>
          </div>

          <!-- Trilha de Marcos do Planeamento (Timeline Overview Bar) -->
          <div class="grid grid-cols-2 md:grid-cols-4 gap-2.5 p-3 rounded-2xl bg-slate-50 border border-slate-200/90 text-xs">
            <div
              v-for="(step, sIdx) in steps"
              :key="step.number"
              class="p-2.5 rounded-xl transition-colors flex items-center gap-2.5"
              :class="sIdx === 2 ? 'bg-violet-100/70 border border-violet-200 text-violet-950 font-semibold' : 'bg-white border border-slate-200/70 text-slate-700'"
            >
              <div
                class="w-7 h-7 rounded-lg flex items-center justify-center font-mono text-2xs font-extrabold shrink-0"
                :class="sIdx === 2 ? 'bg-violet-900 text-white' : 'bg-slate-100 text-slate-800'"
              >
                {{ step.number }}
              </div>
              <div class="min-w-0">
                <span class="block text-3xs font-mono font-bold uppercase tracking-wider text-slate-600">{{ step.timing }}</span>
                <span class="block text-2xs font-bold truncate leading-tight">{{ step.badge }}</span>
              </div>
            </div>
          </div>

          <!-- Escada de Fases (Cascata Sequencial de Planeamento) -->
          <div class="space-y-6 pt-2">
            <template v-for="(step, sIdx) in steps" :key="step.number">
              <!-- Conector Visual da Escada (visível a partir da fase 2 em desktop) -->
              <div
                v-if="sIdx > 0"
                class="hidden md:flex items-center gap-3 py-1"
                :class="sIdx === 1 ? 'md:ml-6 lg:md:ml-10' : sIdx === 2 ? 'md:ml-18 lg:md:ml-26' : 'md:ml-30 lg:md:ml-42'"
              >
                <div class="w-8 h-8 rounded-full bg-violet-100/90 border border-violet-200 text-violet-900 flex items-center justify-center shrink-0 shadow-2xs">
                  <ArrowDownRight :size="16" />
                </div>
                <div class="h-px bg-gradient-to-r from-violet-300 via-slate-200 to-transparent w-40"></div>
                <span class="text-3xs font-mono font-bold uppercase tracking-wider text-slate-600">
                  Transição de Fase · Degrau 0{{ sIdx + 1 }}
                </span>
              </div>

              <!-- Cartão de Fase / Degrau da Escada -->
              <div
                class="transition-all"
                :class="[
                  sIdx === 0 ? 'md:w-11/12 md:max-w-3xl md:ml-0' : '',
                  sIdx === 1 ? 'md:w-11/12 md:max-w-3xl md:ml-12 lg:md:ml-16' : '',
                  sIdx === 2 ? 'md:w-11/12 md:max-w-3xl md:ml-24 lg:md:ml-32' : '',
                  sIdx === 3 ? 'md:w-11/12 md:max-w-3xl md:ml-36 lg:md:ml-48' : ''
                ]"
              >
                <div
                  class="rounded-2xl border p-6 sm:p-7 shadow-xs relative overflow-hidden transition-all hover:shadow-md"
                  :class="sIdx === 2
                    ? 'border-violet-300 bg-gradient-to-br from-violet-50/60 via-white to-white'
                    : 'border-slate-200/90 bg-white hover:border-slate-300'"
                >
                  <!-- Degrau Accent Bar -->
                  <div
                    class="absolute top-0 left-0 bottom-0 w-1.5"
                    :class="sIdx === 2 ? 'bg-violet-900' : 'bg-slate-300'"
                  ></div>

                  <!-- Header do Degrau -->
                  <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
                    <div class="flex items-center gap-3">
                      <span class="w-9 h-9 rounded-xl font-mono font-black text-sm flex items-center justify-center shrink-0 shadow-2xs"
                        :class="sIdx === 2 ? 'bg-violet-900 text-white' : 'bg-slate-100 text-slate-900 border border-slate-200'"
                      >
                        {{ step.number }}
                      </span>
                      <div>
                        <span class="text-3xs font-mono font-extrabold uppercase tracking-wider text-violet-900 block">
                          Degrau 0{{ sIdx + 1 }} de 04
                        </span>
                        <h3 class="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                          {{ step.title }}
                        </h3>
                      </div>
                    </div>

                    <div class="flex items-center gap-2 self-start sm:self-auto">
                      <span class="px-2.5 py-1 rounded-md text-2xs font-mono font-bold bg-violet-100/80 text-violet-900 border border-violet-200/70">
                        {{ step.badge }}
                      </span>
                      <span class="px-2.5 py-1 rounded-md text-2xs font-mono font-semibold bg-slate-100 text-slate-700 border border-slate-200">
                        {{ step.timing }}
                      </span>
                    </div>
                  </div>

                  <!-- Descrição do Degrau -->
                  <p class="text-sm text-slate-600 leading-relaxed pt-4">
                    {{ step.description }}
                  </p>

                  <!-- Checklist de Entregáveis / Ações do Degrau -->
                  <div class="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div
                      v-for="(detail, dIdx) in step.details"
                      :key="dIdx"
                      class="flex items-start gap-2.5 p-2.5 rounded-xl bg-slate-50/70 border border-slate-100 text-xs text-slate-700 leading-relaxed"
                    >
                      <CheckCircle2 :size="15" class="text-violet-900 shrink-0 mt-0.5" />
                      <span>{{ detail }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </template>
          </div>
        </section>

        <Separator />

        <!-- Bloco 3: O que Fazemos vs Limites Rígidos -->
        <section aria-labelledby="boundaries-heading" class="space-y-8">
          <div>
            <Badge variant="secondary">Fronteiras e Salvaguarda</Badge>
            <h2 id="boundaries-heading" class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-2">
              Âmbito de Intervenção e Linhas Vermelhas
            </h2>
            <p class="text-slate-600 text-sm sm:text-base mt-1 max-w-3xl">
              Para proteger a integridade dos participantes e voluntários, o EntreNós segue princípios éticos inegociáveis.
            </p>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <!-- Coluna 1: O que Fazemos -->
            <div class="space-y-4">
              <div class="flex items-center gap-2 text-emerald-700 font-bold text-sm uppercase tracking-wider font-mono">
                <CheckCircle2 :size="18" />
                <span>O que os Workshops Incluem</span>
              </div>
              <div class="space-y-3">
                <Card
                  v-for="(item, idx) in whatWeDo"
                  :key="idx"
                  class="border-emerald-100 bg-emerald-50/20"
                >
                  <CardHeader class="p-4 py-3 space-y-1">
                    <CardTitle class="text-sm font-bold text-slate-900">{{ item.title }}</CardTitle>
                    <CardDescription class="text-xs text-slate-600 leading-relaxed">{{ item.desc }}</CardDescription>
                  </CardHeader>
                </Card>
              </div>
            </div>

            <!-- Coluna 2: Limites Estritos / O que NÃO Fazemos -->
            <div class="space-y-4">
              <div class="flex items-center gap-2 text-rose-700 font-bold text-sm uppercase tracking-wider font-mono">
                <XCircle :size="18" />
                <span>Limites Estritos de Segurança</span>
              </div>
              <div class="space-y-3">
                <Card
                  v-for="(item, idx) in whatWeDoNot"
                  :key="idx"
                  class="border-rose-100 bg-rose-50/20"
                >
                  <CardHeader class="p-4 py-3 space-y-1">
                    <CardTitle class="text-sm font-bold text-slate-900">{{ item.title }}</CardTitle>
                    <CardDescription class="text-xs text-slate-600 leading-relaxed">{{ item.desc }}</CardDescription>
                  </CardHeader>
                </Card>
              </div>
            </div>
          </div>
        </section>

        <!-- CTA Final para Participação ou Apoio -->
        <section class="bg-violet-900 text-white rounded-2xl p-8 md:p-12 space-y-6 text-center">
          <div class="max-w-2xl mx-auto space-y-3">
            <h2 class="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Quer fazer parte dos próximos workshops?
            </h2>
            <p class="text-violet-200 text-sm sm:text-base leading-relaxed">
              Seja como jovem voluntário com vontade de ensinar e aprender, ou como sénior interessado em conviver e aprender no telemóvel, as inscrições estão abertas.
            </p>
          </div>

          <div class="flex flex-wrap items-center justify-center gap-4">
            <RouterLink to="/participar">
              <Button size="lg" class="bg-white hover:bg-violet-50 text-violet-950 font-bold">
                Inscrever como Participante
              </Button>
            </RouterLink>
            <RouterLink to="/pedir-apoio">
              <Button size="lg" class="bg-violet-950/70 border-2 border-violet-300 text-white hover:bg-violet-800 font-semibold shadow-xs">
                Sugerir um Familiar Sénior
              </Button>
            </RouterLink>
          </div>
        </section>

      </div>
    </main>
  </div>
</template>
