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
import { OFFICIAL_PHASES, PROPOSED_SOLUTION } from '@/data/siteContent'

const activeStep = ref(0)
const steps = OFFICIAL_PHASES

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
    desc: 'Os voluntários nunca lidam com dinheiro em numerário, cartões bancários, pagamentos de serviços ou tarefas de compras.'
  },
  {
    title: 'Sem Acesso a Palavras-passe ou Contas Bancárias',
    desc: 'Nas oficinas de telemóvel, os voluntários nunca solicitam senhas, códigos PIN ou efetuam movimentos de homebanking.'
  },
  {
    title: 'Sem Cuidados Médicos ou Administração de Fármacos',
    desc: 'O EntreNós é uma iniciativa comunitária de encontro e não presta atos de enfermagem, apoio domiciliário formal ou medicação.'
  },
  {
    title: 'Sem Cobertura ou Responsabilidades Automáticas Assumidas',
    desc: 'O enquadramento formal, os seguros e o responsável pelo tratamento de dados são contratualizados antes do início das atividades.'
  }
]
</script>

<template>
  <div class="bg-white min-h-screen">
    
    <!-- Hero Editorial com Destaque de Roteiro -->
    <header class="py-14 md:py-20 bg-slate-50 border-b border-slate-200">
      <div class="content-wrap">
        <div class="max-w-3xl space-y-4">
          <div class="flex items-center gap-2 flex-wrap">
            <Badge variant="brand">Modelo Operacional</Badge>
            <Badge variant="outline">12 Workshops no Total</Badge>
            <Badge variant="secondary">Centro Social de Sermonde</Badge>
          </div>
          
          <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Como funciona o projeto EntreNós
          </h1>
          
          <p class="text-base sm:text-lg text-slate-600 leading-relaxed">
            O modelo assenta em <strong class="text-slate-900 font-semibold">12 workshops intergeracionais gratuitos</strong> (quatro por mês durante três meses), articulados com entidades parceiras de Sermonde e focados no encontro, cultura e literacia digital.
          </p>

          <div class="flex items-center gap-3 pt-2 flex-wrap">
            <RouterLink to="/pedir-apoio">
              <Button size="lg" class="bg-violet-900 hover:bg-violet-950 text-white font-bold gap-2">
                <span>Como Participar</span>
                <ArrowRight :size="16" />
              </Button>
            </RouterLink>
            <RouterLink to="/impacto">
              <Button variant="outline" size="lg" class="font-semibold text-slate-700">
                <span>Ver Metas e Orçamento</span>
              </Button>
            </RouterLink>
          </div>
        </div>
      </div>
    </header>

    <!-- Conteúdo Principal: Distribuição dos 12 Workshops e 4 Fases -->
    <main class="py-14 md:py-20">
      <div class="content-wrap space-y-16">

        <!-- Bloco 1: A Distribuição Mensal das Sessões (Secção 3 do PDF) -->
        <section aria-labelledby="distribution-heading" class="space-y-6">
          <div class="max-w-3xl">
            <Badge variant="brand">Secção 3 da Proposta</Badge>
            <h2 id="distribution-heading" class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-2">
              Distribuição Proposta dos 12 Workshops
            </h2>
            <p class="text-slate-600 text-sm sm:text-base mt-1">
              O plano prevê quatro workshops por mês, durante três meses. As atividades serão espaçadas ao longo de cada mês de forma participada.
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            <Card
              v-for="item in PROPOSED_SOLUTION.distribution"
              :key="item.entity"
              class="border-slate-200 hover:border-violet-300 transition-all flex flex-col justify-between"
            >
              <CardHeader class="p-5 pb-3 space-y-2">
                <Badge variant="secondary" class="text-2xs font-mono font-bold max-w-full text-left whitespace-normal leading-tight py-1 px-2.5 inline-block">{{ item.frequency }}</Badge>
                <CardTitle class="text-base font-bold text-slate-900 leading-snug">{{ item.entity }}</CardTitle>
              </CardHeader>
              <CardContent class="p-5 pt-0 text-xs sm:text-sm text-slate-600 leading-relaxed">
                {{ item.focus }}
              </CardContent>
            </Card>
          </div>

          <p class="text-xs text-slate-500 italic max-w-3xl">
            * A colaboração das três entidades na dinamização está confirmada. A distribuição de uma sessão mensal por entidade é a proposta de referência sujeita a articulação de calendário e temas. As 3 sessões de telemóvel do Grupo de Jovens estão incluídas nas 12 no total.
          </p>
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
            <Badge variant="brand">Transparência & Limites</Badge>
            <h2 id="boundaries-heading" class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-2">
              O que o projeto faz e o que não faz
            </h2>
            <p class="text-slate-600 text-sm sm:text-base mt-1 max-w-3xl">
              Fronteiras rigorosas que asseguram a integridade dos voluntários e a tranquilidade das famílias e participantes.
            </p>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <!-- Coluna Positiva: O que fazemos -->
            <div class="space-y-4">
              <div class="flex items-center gap-2 text-emerald-800 font-bold text-base">
                <CheckCircle2 :size="20" />
                <span>O Que Está no Âmbito do EntreNós</span>
              </div>
              <div class="space-y-3">
                <div
                  v-for="(item, idx) in whatWeDo"
                  :key="idx"
                  class="p-4 rounded-xl border border-emerald-100 bg-emerald-50/50 space-y-1"
                >
                  <h4 class="text-sm font-bold text-slate-900">{{ item.title }}</h4>
                  <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">{{ item.desc }}</p>
                </div>
              </div>
            </div>

            <!-- Coluna Negativa: O que não fazemos -->
            <div class="space-y-4">
              <div class="flex items-center gap-2 text-rose-800 font-bold text-base">
                <XCircle :size="20" />
                <span>O Que Não Fazemos (Limites Rígidos)</span>
              </div>
              <div class="space-y-3">
                <div
                  v-for="(item, idx) in whatWeDoNot"
                  :key="idx"
                  class="p-4 rounded-xl border border-rose-100 bg-rose-50/50 space-y-1"
                >
                  <h4 class="text-sm font-bold text-slate-900">{{ item.title }}</h4>
                  <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">{{ item.desc }}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

      </div>
    </main>

  </div>
</template>
