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
import logoGjs from '@/assets/grupodejovens.png'

// 4 Entidades Parceiras Oficiais com os 12 Workshops (sem sessões inventadas)
const partnerWorkshops = [
  {
    name: 'Associação Sermonde Cultural',
    role: 'Cultura, Memória & Tradições Locais',
    badge: '3 Workshops',
    logo: '/partners/associacao-sermonde-cultural.png',
    areaTag: 'Cultura & Identidade',
    description: 'Workshops dedicados à partilha de saberes e memórias da nossa terra: tradições locais, instrumentos regionais, histórias de vida e convívio entre gerações.',
    contribution: 'Parceria confirmada para dinamização e valorização cultural da comunidade de Sermonde.'
  },
  {
    name: 'Tenda do Encontro (Maranatha — IPSS)',
    role: 'Partilha Comunitária & Vivências',
    badge: '3 Workshops',
    logo: '/partners/tenda-do-encontro-maranatha.png',
    areaTag: 'Relações Humanas & Escuta',
    description: 'Encontros de diálogo, acolhimento mútuo e escuta ativa, promovendo a aproximação humana e combatendo o isolamento social dos seniores da freguesia.',
    contribution: 'Experiência social consolidada em acompanhamento humano e metodologias de inclusão relacional.'
  },
  {
    name: 'Tuna Juvenil de Sermonde',
    role: 'Música Tradicional, Cantares & Ritmo',
    badge: '3 Workshops',
    logo: '/partners/tuna-juvenil-sermonde.jpg',
    areaTag: 'Música & Tradição Popular',
    description: 'Sessões dinâmicas de cantares tradicionais, ritmos regionais e experimentação sonora, utilizando a música como ponte natural de afeto e proximidade entre gerações.',
    contribution: 'Juventude e tradição musical viva no Centro Social para celebrar a alegria do encontro.'
  },
  {
    name: 'Grupo de Jovens de Sermonde',
    role: 'Inclusão Digital no Telemóvel & Dinamização',
    badge: '3 Oficinas Práticas',
    logo: logoGjs,
    areaTag: 'Apoio Digital Prático',
    description: 'Apoio paciente e individualizado no próprio telemóvel do participante: chamadas, mensagens com familiares, fotografias e alertas práticos contra burlas.',
    contribution: 'Mentoria jovem presencial, 100% gratuita, sem retenção de palavras-passe nem formalidades complexas.'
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
  <div class="space-y-12 sm:space-y-16">
    <!-- Hero com Enquadramento Oficial -->
    <header class="bg-slate-50 border-b border-slate-200 py-8 sm:py-12 md:py-16">
      <div class="content-wrap space-y-4">
        <!-- Badges reorganizados com proporção e quebra limpa em qualquer ecrã -->
        <div class="flex items-center gap-1.5 sm:gap-2 flex-wrap">
          <Badge variant="brand" class="text-xs font-bold py-1 px-3">
            Metodologia Oficial
          </Badge>
          <Badge variant="secondary" class="text-xs font-semibold py-1 px-2.5">
            12 Workshops Gratuitos
          </Badge>
          <Badge variant="outline" class="text-xs font-medium py-1 px-2.5 bg-white text-slate-700 border-slate-200">
            Centro Social de Sermonde
          </Badge>
        </div>
        
        <h1 class="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
          Como funciona o EntreNós na prática
        </h1>
        
        <p class="text-sm sm:text-base md:text-lg text-slate-600 max-w-3xl leading-relaxed">
          O projeto junta quatro entidades locais de Sermonde no Centro Social para dinamizar 12 sessões comunitárias gratuitas, combinando cultura, música, memórias e apoio no telemóvel ao longo de 3 meses.
        </p>

        <!-- Indicadores Rápidos: Grid harmonizada com alturas consistentes em mobile -->
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 pt-2 sm:pt-4">
          <div class="p-3.5 sm:p-4 rounded-xl bg-white border border-slate-200/80 shadow-2xs flex flex-col justify-between">
            <span class="block text-2xl sm:text-3xl font-black text-violet-950 font-mono">12</span>
            <span class="text-xs text-slate-600 font-medium mt-1 leading-snug">Workshops no Total</span>
          </div>
          <div class="p-3.5 sm:p-4 rounded-xl bg-white border border-slate-200/80 shadow-2xs flex flex-col justify-between">
            <span class="block text-2xl sm:text-3xl font-black text-violet-950 font-mono">3 Meses</span>
            <span class="text-xs text-slate-600 font-medium mt-1 leading-snug">Duração do Piloto</span>
          </div>
          <div class="p-3.5 sm:p-4 rounded-xl bg-white border border-slate-200/80 shadow-2xs flex flex-col justify-between">
            <span class="block text-2xl sm:text-3xl font-black text-violet-950 font-mono">4</span>
            <span class="text-xs text-slate-600 font-medium mt-1 leading-snug">Entidades Locais</span>
          </div>
          <div class="p-3.5 sm:p-4 rounded-xl bg-white border border-slate-200/80 shadow-2xs flex flex-col justify-between">
            <span class="block text-2xl sm:text-3xl font-black text-violet-950 font-mono">100%</span>
            <span class="text-xs text-slate-600 font-medium mt-1 leading-snug">Gratuito & Acessível</span>
          </div>
        </div>
      </div>
    </header>

    <div class="py-4 sm:py-8 md:py-12">
      <div class="content-wrap space-y-12 sm:space-y-16">

        <!-- BLOCO 1: As 4 Entidades Parceiras e os 12 Workshops com Logótipos Reais -->
        <section aria-labelledby="partners-grid-heading" class="space-y-6 sm:space-y-8">
          <div class="max-w-3xl space-y-2">
            <Badge variant="brand">Cooperação Comunitária</Badge>
            <h2 id="partners-grid-heading" class="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
              Os 12 Workshops e as 4 Entidades Dinamizadoras
            </h2>
            <p class="text-slate-600 text-xs sm:text-sm md:text-base leading-relaxed">
              Cada entidade parceira dinamiza 3 workshops temáticos no Centro Social de Sermonde, totalizando 12 sessões gratuitas abertas à comunidade ao longo de 3 meses.
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            <article
              v-for="(item, idx) in partnerWorkshops"
              :key="idx"
              class="rounded-2xl border border-slate-200/90 bg-white p-4.5 sm:p-7 shadow-xs hover:border-violet-300 hover:shadow-md transition-all flex flex-col justify-between gap-5 sm:gap-6"
            >
              <div class="space-y-4 sm:space-y-5">
                <!-- Cabeçalho do Card: Logótipo Oficial + Títulos + Badges integrados sem aperto -->
                <div class="flex items-start gap-3 sm:gap-4">
                  <!-- Contentor do Logótipo com Moldura Limpa -->
                  <div class="w-12 h-12 sm:w-14 sm:h-14 rounded-xl border border-slate-200/80 bg-white p-2 flex items-center justify-center shrink-0 shadow-2xs">
                    <img
                      :src="item.logo"
                      :alt="item.name"
                      class="w-full h-full object-contain"
                    />
                  </div>

                  <div class="min-w-0 flex-1">
                    <!-- Badges superiores para mobile e desktop -->
                    <div class="flex items-center justify-between gap-2 mb-1.5 flex-wrap">
                      <div class="flex items-center gap-1.5">
                        <span class="inline-flex items-center px-2 py-0.5 rounded-full text-2xs font-black bg-violet-100 text-violet-900 font-mono border border-violet-200/80">
                          {{ item.badge }}
                        </span>
                        <span class="text-3xs font-mono text-slate-500 font-bold uppercase tracking-wider">
                          Centro Social
                        </span>
                      </div>
                    </div>

                    <h3 class="text-base sm:text-lg font-extrabold text-slate-900 leading-snug">
                      {{ item.name }}
                    </h3>
                    <span class="text-xs font-semibold text-violet-800 block mt-0.5">
                      {{ item.role }}
                    </span>
                  </div>
                </div>

                <!-- Descrição do papel da entidade nos workshops -->
                <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {{ item.description }}
                </p>

                <!-- Pílula de Enquadramento / Contributo -->
                <div class="p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-700 flex items-start gap-2.5">
                  <CheckCircle2 :size="15" class="text-violet-900 shrink-0 mt-0.5" />
                  <span class="leading-relaxed"><strong>Contributo:</strong> {{ item.contribution }}</span>
                </div>
              </div>

              <!-- Rodapé do Card com quebra prevenida -->
              <div class="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-2xs text-slate-500">
                <span class="font-medium flex items-center gap-1.5 min-w-0 truncate">
                  <MapPin :size="12" class="text-violet-700 shrink-0" />
                  <span class="truncate">Sermonde, Vila Nova de Gaia</span>
                </span>
                <span class="font-mono font-bold text-violet-900 bg-violet-50 px-2 py-0.5 rounded whitespace-nowrap shrink-0 border border-violet-100/60">
                  1 Sessão / Mês
                </span>
              </div>
            </article>
          </div>
        </section>

        <Separator />

        <!-- BLOCO 2: As 4 Fases de Implementação (Planeamento em Escada) -->
        <section aria-labelledby="phases-heading" class="space-y-6 sm:space-y-8">
          <div class="max-w-3xl space-y-2">
            <Badge variant="brand">Cronograma Operacional</Badge>
            <h2 id="phases-heading" class="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
              As 4 Fases de Implementação do Piloto
            </h2>
            <p class="text-slate-600 text-xs sm:text-sm md:text-base leading-relaxed">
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
          <div class="relative space-y-4 sm:space-y-6 pt-2">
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
              <div class="p-4.5 sm:p-7 rounded-2xl bg-white border-2 border-slate-200/90 hover:border-violet-400 shadow-xs hover:shadow-md transition-all space-y-4">
                <div class="flex items-start justify-between gap-3 flex-wrap">
                  <div class="flex items-start sm:items-center gap-3 min-w-0">
                    <span class="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-violet-950 text-white font-mono font-bold flex items-center justify-center text-xs sm:text-sm shadow-xs shrink-0">
                      {{ phase.number }}
                    </span>
                    <div class="min-w-0">
                      <div class="flex items-center gap-2 flex-wrap">
                        <span class="text-xs font-mono font-bold text-violet-900 bg-violet-100 px-2 py-0.5 rounded-md">
                          {{ phase.timing }}
                        </span>
                        <span class="text-2xs font-bold uppercase tracking-wider text-slate-500">Fase {{ phase.number }}</span>
                      </div>
                      <h3 class="text-base sm:text-xl font-bold text-slate-900 mt-1 leading-snug">
                        {{ phase.title }}
                      </h3>
                    </div>
                  </div>
                  <Badge variant="outline" class="border-violet-200 text-violet-900 font-semibold bg-violet-50/50 shrink-0 text-2xs sm:text-xs">
                    {{ phase.badge }}
                  </Badge>
                </div>

                <p class="text-slate-600 text-xs sm:text-sm md:text-base leading-relaxed">
                  {{ phase.description }}
                </p>

                <div class="pt-2 border-t border-slate-100">
                  <span class="text-xs font-bold text-slate-700 block mb-2">Entregas e Ações Destaque:</span>
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600">
                    <div
                      v-for="(detail, dIdx) in phase.details"
                      :key="dIdx"
                      class="flex items-start gap-2 bg-slate-50 p-2 sm:p-2.5 rounded-lg border border-slate-100"
                    >
                      <CheckCircle2 :size="14" class="text-violet-900 shrink-0 mt-0.5" />
                      <span class="leading-relaxed">{{ detail }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Separator />

        <!-- BLOCO 3: Âmbito de Intervenção e Linhas Vermelhas -->
        <section aria-labelledby="scope-heading" class="space-y-6 sm:space-y-8">
          <div class="max-w-3xl space-y-2">
            <Badge variant="brand">Salvaguarda e Ética</Badge>
            <h2 id="scope-heading" class="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
              O que fazemos e quais são as nossas linhas vermelhas
            </h2>
            <p class="text-slate-600 text-xs sm:text-sm md:text-base leading-relaxed">
              Para total transparência e tranquilidade dos seniores e das suas famílias, definimos claramente o âmbito de ação das nossas sessões no Centro Social de Sermonde.
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8">
            <!-- O que os Workshops Incluem -->
            <div class="p-5 sm:p-8 rounded-2xl bg-emerald-50/60 border border-emerald-200 space-y-3 sm:space-y-4">
              <div class="flex items-center gap-2">
                <CheckCircle2 :size="20" class="text-emerald-800 shrink-0" />
                <h3 class="text-base sm:text-lg font-bold text-emerald-950">
                  O que os Workshops Incluem
                </h3>
              </div>
              <ul class="space-y-2.5 sm:space-y-3 text-xs sm:text-sm text-emerald-900">
                <li
                  v-for="(inc, idx) in boundaries.included"
                  :key="idx"
                  class="flex items-start gap-2.5"
                >
                  <span class="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0 mt-2"></span>
                  <span class="leading-relaxed">{{ inc }}</span>
                </li>
              </ul>
            </div>

            <!-- Linhas Vermelhas / O que NÃO Fazemos -->
            <div class="p-5 sm:p-8 rounded-2xl bg-rose-50/60 border border-rose-200 space-y-3 sm:space-y-4">
              <div class="flex items-center gap-2">
                <AlertTriangle :size="20" class="text-rose-800 shrink-0" />
                <h3 class="text-base sm:text-lg font-bold text-rose-950">
                  Linhas Vermelhas de Segurança
                </h3>
              </div>
              <ul class="space-y-2.5 sm:space-y-3 text-xs sm:text-sm text-rose-900">
                <li
                  v-for="(exc, idx) in boundaries.strictlyExcluded"
                  :key="idx"
                  class="flex items-start gap-2.5"
                >
                  <span class="w-1.5 h-1.5 rounded-full bg-rose-600 shrink-0 mt-2"></span>
                  <span class="leading-relaxed">{{ exc }}</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <!-- CTA Final para Participação: Design Renovado com Contraste Perfeito -->
        <section class="cta-banner-wrapper" aria-labelledby="cta-heading">
          <div class="cta-content-container">
            <span class="cta-pill-tag">Inscrições & Colaboração Aberta</span>
            <h2 id="cta-heading" class="cta-title">
              Quer fazer parte dos próximos workshops?
            </h2>
            <p class="cta-description">
              Seja como jovem voluntário com vontade de ensinar e aprender, ou como sénior interessado em conviver e aprender no telemóvel, as portas do Centro Social de Sermonde estão abertas.
            </p>

            <div class="cta-actions-group">
              <RouterLink
                to="/participar"
                class="cta-btn-primary"
              >
                <span>Inscrever como Participante</span>
                <ArrowRight :size="16" aria-hidden="true" />
              </RouterLink>
              <RouterLink
                to="/participar?modo=apoio"
                class="cta-btn-secondary"
              >
                <span>Sugerir um Familiar Sénior</span>
              </RouterLink>
            </div>
          </div>
        </section>

      </div>
    </div>
  </div>
</template>

<style scoped>
/* Banner CTA de Alto Impacto e Contraste WCAG AAA */
.cta-banner-wrapper {
  position: relative;
  overflow: hidden;
  border-radius: 1.5rem;
  background: linear-gradient(135deg, #2e1065 0%, #1e1b4b 60%, #0f172a 100%);
  border: 1px solid rgba(168, 85, 247, 0.3);
  box-shadow: 0 20px 40px -15px rgba(46, 16, 101, 0.4);
  padding: 2.25rem 1.25rem;
  text-align: center;
}

@media (min-width: 640px) {
  .cta-banner-wrapper {
    padding: 4rem 2.5rem;
    border-radius: 2rem;
  }
}

.cta-content-container {
  max-width: 44rem;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.25rem;
  position: relative;
  z-index: 10;
}

.cta-pill-tag {
  display: inline-flex;
  align-items: center;
  padding: 0.35rem 0.85rem;
  border-radius: 9999px;
  background-color: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: #f1f5f9;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.cta-title {
  color: #ffffff !important;
  font-size: clamp(1.5rem, 4vw, 2.75rem);
  font-weight: 800;
  letter-spacing: -0.025em;
  line-height: 1.18;
  margin: 0;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
}

.cta-description {
  color: #e2e8f0;
  font-size: clamp(0.875rem, 1.8vw, 1.125rem);
  line-height: 1.6;
  margin: 0;
  max-width: 38rem;
}

.cta-actions-group {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 0.75rem;
  padding-top: 0.75rem;
  width: 100%;
}

@media (min-width: 640px) {
  .cta-actions-group {
    flex-direction: row;
    align-items: center;
    justify-content: center;
    gap: 1rem;
    width: auto;
  }
}

.cta-btn-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.85rem 1.65rem;
  border-radius: 9999px;
  background-color: #ffffff;
  color: #2e1065;
  font-size: 0.9375rem;
  font-weight: 700;
  text-decoration: none;
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.2);
  width: 100%;
}

@media (min-width: 640px) {
  .cta-btn-primary {
    width: auto;
  }
}

.cta-btn-primary:hover {
  background-color: #f5f3ff;
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.25);
}

.cta-btn-secondary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.85rem 1.65rem;
  border-radius: 9999px;
  background-color: rgba(255, 255, 255, 0.1);
  color: #ffffff;
  font-size: 0.9375rem;
  font-weight: 600;
  text-decoration: none;
  border: 1px solid rgba(255, 255, 255, 0.3);
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
  backdrop-filter: blur(8px);
  width: 100%;
}

@media (min-width: 640px) {
  .cta-btn-secondary {
    width: auto;
  }
}

.cta-btn-secondary:hover {
  background-color: rgba(255, 255, 255, 0.2);
  border-color: rgba(255, 255, 255, 0.5);
  transform: translateY(-2px);
}
</style>
