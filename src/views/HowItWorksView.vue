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
  Sparkles,
  ArrowRight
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

        <!-- Bloco 1: A Distribuição Mensal das Sessões (Secção 3 do PDF) — Anti-Slop Redesign -->
        <section aria-labelledby="distribution-heading" class="space-y-6">
          <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div class="max-w-2xl space-y-1.5">
              <Badge variant="brand">Secção 3 da Proposta · Modelo Operacional</Badge>
              <h2 id="distribution-heading" class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Distribuição Proposta dos 12 Workshops
              </h2>
              <p class="text-slate-600 text-sm sm:text-base leading-relaxed">
                Quatro workshops por mês ao longo de um trimestre, dinamizados em articulação direta com as entidades de referência da comunidade.
              </p>
            </div>

            <!-- Total Counter Capsule -->
            <div class="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-violet-50 border border-violet-200/80 text-violet-900 self-start md:self-auto shrink-0 shadow-xs">
              <Calendar :size="18" class="text-violet-700 shrink-0" />
              <div class="flex flex-col">
                <span class="text-3xs font-bold font-mono uppercase tracking-wider text-violet-700">Ciclo Piloto de 3 Meses</span>
                <span class="text-sm font-extrabold text-violet-950 font-mono">12 Workshops (4/mês)</span>
              </div>
            </div>
          </div>

          <!-- Grelha Editorial dos 4 Dinamizadores com Logótipos e Pílulas Uniformes -->
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            <article
              v-for="item in workshopsDistribution"
              :key="item.entity"
              class="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs hover:border-violet-300 hover:shadow-md transition-all flex flex-col justify-between gap-4 group"
            >
              <div class="space-y-4">
                <!-- Cabeçalho com Logótipo e Pílula de Carga -->
                <div class="flex items-start justify-between gap-2.5">
                  <div class="w-12 h-12 rounded-xl border border-slate-200/80 bg-slate-50/80 p-1 flex items-center justify-center shrink-0 shadow-2xs group-hover:scale-105 transition-transform">
                    <img
                      :src="item.logo"
                      :alt="item.entity"
                      class="w-full h-full object-contain rounded-lg"
                    />
                  </div>

                  <div class="text-right">
                    <span class="inline-block px-2.5 py-0.5 rounded-full text-2xs font-extrabold bg-violet-100/80 text-violet-900 font-mono">
                      {{ item.sessionsBadge }}
                    </span>
                    <span class="block text-3xs font-medium text-slate-500 mt-0.5">
                      {{ item.cadence }}
                    </span>
                  </div>
                </div>

                <!-- Título e Área Temática -->
                <div class="space-y-1">
                  <span class="inline-block text-3xs font-bold uppercase tracking-wider text-violet-700">
                    {{ item.area }}
                  </span>
                  <h3 class="text-base font-bold text-slate-900 leading-snug">
                    {{ item.entity }}
                  </h3>
                </div>

                <!-- Descrição Prática -->
                <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {{ item.description }}
                </p>
              </div>

              <!-- Rodapé do Cartão com Indicador Local -->
              <div class="pt-3 border-t border-slate-100 flex items-center justify-between text-2xs text-slate-500">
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

        <!-- Bloco 2: As 4 Fases do Piloto -->
        <section aria-labelledby="steps-heading" class="space-y-8">
          <div>
            <Badge variant="outline">Metodologia Oficial</Badge>
            <h2 id="steps-heading" class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-2">
              As 4 Fases de Implementação do Projeto-Piloto
            </h2>
            <p class="text-slate-600 text-sm sm:text-base mt-1 max-w-3xl">
              Uma estrutura transparente e responsável, desenhada para garantir a segurança dos participantes e a solidez institucional.
            </p>
          </div>

          <!-- Roteiro de Fases em Cartões Numerados -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card
              v-for="step in steps"
              :key="step.number"
              class="border-slate-200 hover:border-violet-300 transition-all"
            >
              <CardHeader class="p-6 pb-4 space-y-3">
                <div class="flex items-center justify-between gap-2">
                  <span class="font-mono font-extrabold text-2xl text-violet-900">{{ step.number }}</span>
                  <div class="flex items-center gap-1.5">
                    <Badge variant="secondary" class="text-2xs font-mono font-bold">{{ step.badge }}</Badge>
                    <Badge variant="outline" class="text-2xs font-mono">{{ step.timing }}</Badge>
                  </div>
                </div>
                <CardTitle class="text-lg font-bold text-slate-900">{{ step.title }}</CardTitle>
                <CardDescription class="text-sm text-slate-600 leading-relaxed">{{ step.description }}</CardDescription>
              </CardHeader>
              <Separator />
              <CardContent class="p-6 py-4">
                <ul class="space-y-2">
                  <li
                    v-for="(detail, dIdx) in step.details"
                    :key="dIdx"
                    class="flex items-start gap-2 text-xs sm:text-sm text-slate-700 leading-relaxed"
                  >
                    <CheckCircle2 :size="15" class="text-violet-900 shrink-0 mt-0.5" />
                    <span>{{ detail }}</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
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
              <Button size="lg" variant="outline" class="border-violet-400 text-white hover:bg-violet-800 font-semibold">
                Sugerir um Familiar Sénior
              </Button>
            </RouterLink>
          </div>
        </section>

      </div>
    </main>
  </div>
</template>
