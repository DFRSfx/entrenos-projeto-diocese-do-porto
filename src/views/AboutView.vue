<script setup lang="ts">
import { RouterLink } from 'vue-router'
import {
  FileText,
  ShieldCheck,
  Users,
  Compass,
  HeartHandshake,
  CheckCircle2,
  Calendar,
  Layers,
  ArrowRight,
  ExternalLink,
  Target,
  Banknote,
  Leaf,
  MapPin,
  Building,
  RefreshCw,
  Megaphone,
  Coins,
  Palette,
  Info
} from 'lucide-vue-next'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import OdsGrid from '@/components/OdsGrid.vue'
import CommunityPartners from '@/components/CommunityPartners.vue'
import logoGjs from '@/assets/grupodejovens.png'
import { SITE_INFO, OFFICIAL_PHASES, KIT_ENTRENOS_ELEMENTS } from '@/data/siteContent'

const projectPhases = OFFICIAL_PHASES
const kitElements = KIT_ENTRENOS_ELEMENTS
const churchMapsUrl = SITE_INFO.mapsUrl

// 5 Rubricas do Orçamento com Metadados Editoriais
const budgetAllocation = [
  {
    phase: 'Consumíveis & Dinâmicas dos Workshops',
    shortName: 'Consumíveis',
    amount: '700 €',
    percent: '46.7%',
    share: 46.7,
    color: '#4c1d95',
    icon: Palette,
    tag: 'Principal Rubrica Operacional',
    description: 'Materiais práticos e consumíveis específicos para a realização dos workshops das entidades parceiras (expressão artística, música, cultura e dinâmicas de convívio).'
  },
  {
    phase: 'Recursos Reutilizáveis de Apoio',
    shortName: 'Reutilizáveis',
    amount: '300 €',
    percent: '20.0%',
    share: 20.0,
    color: '#6d28d9',
    icon: RefreshCw,
    tag: 'Longa Duração',
    description: 'Equipamentos de suporte comum e materiais duradouros para permanência e apoio às sessões no Centro Social de Sermonde.'
  },
  {
    phase: 'Organização, Logística & Salvaguarda',
    shortName: 'Segurança',
    amount: '200 €',
    percent: '13.3%',
    share: 13.3,
    color: '#7c3aed',
    icon: ShieldCheck,
    tag: 'Salvaguarda & Seguros',
    description: 'Procedimentos preventivos de segurança, seguros de atividade e materiais básicos de primeiros socorros para proteção dos participantes.'
  },
  {
    phase: 'Divulgação Local & Fichas em Papel',
    shortName: 'Divulgação',
    amount: '150 €',
    percent: '10.0%',
    share: 10.0,
    color: '#0284c7',
    icon: Megaphone,
    tag: 'Acesso Inclusivo',
    description: 'Cartazes informativos físicos, folhetos em papel de fácil leitura e fichas de atividade impressas para entrega direta aos seniores.'
  },
  {
    phase: 'Reserva para Imprevistos Justificados',
    shortName: 'Contingência',
    amount: '150 €',
    percent: '10.0%',
    share: 10.0,
    color: '#059669',
    icon: Coins,
    tag: 'Rigor Financeiro',
    description: 'Margem de contingência estrita para pequenos ajustes operacionais indispensáveis ao longo do trimestre do projeto-piloto.'
  }
]
</script>

<template>
  <div class="space-y-16">
    
    <!-- Hero / Apresentação Institucional Padronizado -->
    <header class="bg-slate-50 border-b border-slate-200 py-12 md:py-16">
      <div class="content-wrap">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <!-- Coluna Esquerda: Contexto Editorial -->
          <div class="lg:col-span-7 space-y-6">
            <div class="space-y-3">
              <div class="flex items-center gap-2 flex-wrap">
                <Badge variant="brand">Candidatura Diocesana</Badge>
                <Badge variant="secondary">Paróquia de Sermonde</Badge>
                <Badge variant="outline">Pastoral Social</Badge>
              </div>
              
              <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Nascido da juventude de Sermonde para a nossa terra.
              </h1>
              
              <p class="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                O <strong class="text-slate-900 font-semibold">EntreNós</strong> é uma proposta de intervenção comunitária do <a :href="SITE_INFO.gjsUrl" target="_blank" rel="noopener noreferrer" class="text-violet-900 hover:text-violet-700 underline font-semibold" title="Visitar página do Grupo de Jovens de Sermonde (abre num novo separador)">Grupo de Jovens de Sermonde</a> para aproximar gerações através de 12 workshops intergeracionais gratuitos no Centro Social de Sermonde, com dinâmicas culturais, partilha de vivências e inclusão digital no telemóvel.
              </p>
            </div>

            <div class="flex flex-wrap items-center gap-3 pt-2">
              <RouterLink to="/como-funciona">
                <Button size="lg" class="bg-violet-900 hover:bg-violet-950 text-white font-semibold inline-flex items-center gap-2">
                  <span>Conhecer a Metodologia</span>
                  <ArrowRight :size="16" class="text-white" aria-hidden="true" />
                </Button>
              </RouterLink>
              <Button
                as="a"
                :href="SITE_INFO.pdfPath"
                target="_blank"
                variant="outline"
                size="lg"
                class="text-slate-700 font-semibold"
                aria-label="Consultar Dossiê Oficial em formato PDF (abre num novo separador)"
              >
                <FileText :size="16" aria-hidden="true" />
                <span>Consultar Proposta Oficial (PDF · 8 Pág.)</span>
                <ExternalLink :size="13" class="opacity-70 ml-1" />
              </Button>
            </div>
          </div>

          <!-- Coluna Direita: Cartão do Grupo de Jovens -->
          <div class="lg:col-span-5">
            <Card class="border-slate-300 shadow-sm bg-white overflow-hidden">
              <div class="h-2 bg-gradient-to-r from-violet-600 to-indigo-600"></div>
              <CardHeader class="p-6 pb-4 space-y-4">
                <div class="flex items-center justify-between">
                  <Badge variant="brand">Entidade Proponente</Badge>
                  <span class="text-2xs font-mono text-slate-500 font-bold uppercase">Fundação Comunitária</span>
                </div>
                <div class="flex items-center gap-4">
                  <div class="w-14 h-14 rounded-full border border-slate-200 bg-slate-50 p-1 flex items-center justify-center shrink-0 shadow-xs">
                    <img :src="logoGjs" alt="Grupo de Jovens de Sermonde" class="w-full h-full object-contain rounded-full" />
                  </div>
                  <div>
                    <CardTitle class="text-xl font-bold text-slate-900">Grupo de Jovens de Sermonde</CardTitle>
                    <CardDescription class="text-xs text-slate-500 mt-0.5">Paróquia de Sermonde (São Pedro) · Diocese do Porto</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent class="p-6 pt-0 space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
                <p>
                  Grupo paroquial que dinamiza a juventude local e promove a integração intergeracional, voluntariado social e serviço à comunidade de Sermonde no âmbito da Diocese do Porto.
                </p>
                
                <div class="pt-3 border-t border-slate-100 flex flex-col gap-2">
                  <a
                    :href="churchMapsUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="flex items-center gap-2 text-xs text-slate-600 hover:text-violet-900 transition-colors"
                  >
                    <MapPin :size="14" class="text-violet-700 shrink-0" />
                    <span>Igreja Paroquial de Sermonde (São Pedro), VN Gaia</span>
                  </a>
                  <a
                    :href="SITE_INFO.gjsUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="flex items-center gap-2 text-xs text-violet-900 font-semibold hover:underline"
                  >
                    <ExternalLink :size="14" class="shrink-0" />
                    <span>Página Oficial do Grupo de Jovens</span>
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </header>

    <main class="py-14 md:py-20">
      <div class="content-wrap space-y-16">
        
        <!-- Parcerias Locais & Espaço Cedido (Secção 5 do PDF) -->
        <section class="space-y-8">
          <div class="max-w-3xl space-y-2">
            <Badge variant="brand">Cooperação Local</Badge>
            <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Parcerias confirmadas e espaço comunitário
            </h2>
            <p class="text-slate-600 text-sm sm:text-base leading-relaxed">
              O projeto junta a Junta de Freguesia (disponibilização do espaço e divulgação pública) e três entidades de referência para a dinamização prática dos workshops.
            </p>
          </div>

          <!-- Centro Social em Destaque -->
          <Card class="border-violet-200 bg-violet-50/40">
            <CardContent class="p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div class="flex items-start gap-3.5">
                <div class="w-10 h-10 rounded-lg bg-violet-100 text-violet-900 flex items-center justify-center shrink-0 mt-0.5">
                  <Building :size="22" />
                </div>
                <div class="space-y-1">
                  <h3 class="text-base font-bold text-slate-900">Centro Social de Sermonde (Espaço das Sessões)</h3>
                  <p class="text-xs sm:text-sm text-slate-600">
                    Espaço comunitário com capacidade para cerca de 80 pessoas, dotado de plataforma elevatória para total acessibilidade de todos os participantes.
                  </p>
                </div>
              </div>
              <Badge variant="secondary" class="shrink-0">Espaço Cedido</Badge>
            </CardContent>
          </Card>

          <!-- Componente Oficial de Parceiros Locais -->
          <CommunityPartners />
        </section>

        <Separator />

        <!-- Fases de Implementação Oficiais (Secção 3 e 8 do PDF) -->
        <section class="space-y-8">
          <div class="max-w-3xl space-y-2">
            <Badge variant="outline">Secções 3, 7 e 8 da Proposta</Badge>
            <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              As 4 fases do projeto-piloto
            </h2>
            <p class="text-slate-600 text-sm sm:text-base leading-relaxed">
              Estrutura planeada para assegurar rigor operacional, enquadramento de salvaguarda e avaliação transparente.
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card
              v-for="phase in projectPhases"
              :key="phase.number"
              class="border-slate-200 hover:border-violet-300 transition-all flex flex-col justify-between"
            >
              <CardHeader class="p-5 pb-3 space-y-2">
                <div class="flex items-center justify-between">
                  <span class="font-mono font-bold text-xl text-violet-900">{{ phase.number }}</span>
                  <Badge variant="secondary" class="text-2xs font-mono font-bold">{{ phase.badge }}</Badge>
                </div>
                <CardTitle class="text-base font-bold text-slate-900 leading-snug">{{ phase.title }}</CardTitle>
              </CardHeader>
              <CardContent class="p-5 pt-0 text-xs sm:text-sm text-slate-600 leading-relaxed">
                {{ phase.description }}
              </CardContent>
            </Card>
          </div>
        </section>

        <Separator />

        <!-- Orçamento Proposto: 1.500 € (Secção 11 do PDF) — Anti-Slop Editorial Ledger -->
        <section class="space-y-8">
          <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div class="max-w-2xl space-y-2">
              <Badge variant="brand">Transparência Financeira · Secção 11 da Proposta</Badge>
              <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Orçamento Proposto para o Prémio (1.500 €)
              </h2>
              <p class="text-slate-600 text-sm sm:text-base leading-relaxed">
                Aplicação responsável do valor integral em 5 rubricas diretas para o ciclo piloto de 3 meses. 100% focado no apoio comunitário, sem despesas supérfluas nem encargos com rendas.
              </p>
            </div>

            <!-- Total Badge & Guarantee -->
            <div class="flex flex-wrap items-center gap-3 shrink-0">
              <div class="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-violet-50 border border-violet-200/80 text-violet-900 shadow-xs">
                <Banknote :size="20" class="text-violet-700 shrink-0" />
                <div class="flex flex-col">
                  <span class="text-3xs font-bold font-mono uppercase tracking-wider text-violet-700">Dotação Total</span>
                  <span class="text-xl font-extrabold text-violet-950 font-mono leading-tight">1.500 €</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Barra de Distribuição Proporcional -->
          <div class="space-y-3 bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs">
            <div class="flex items-center justify-between text-xs text-slate-600 font-medium">
              <span class="font-bold text-slate-900">Distribuição Proporcional do Investimento</span>
              <span class="text-violet-900 font-mono font-bold">100% Execução Direta</span>
            </div>
            
            <div class="h-3.5 w-full bg-slate-100 rounded-full overflow-hidden flex gap-0.5" role="progressbar" aria-label="Distribuição do orçamento">
              <div
                v-for="item in budgetAllocation"
                :key="item.phase"
                :style="{ width: `${item.share}%`, backgroundColor: item.color }"
                :title="`${item.shortName}: ${item.amount} (${item.percent})`"
                class="h-full transition-all"
              ></div>
            </div>

            <div class="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-2xs text-slate-600">
              <div v-for="item in budgetAllocation" :key="item.phase" class="flex items-center gap-1.5">
                <span class="w-2.5 h-2.5 rounded-full shrink-0" :style="{ backgroundColor: item.color }"></span>
                <span class="font-medium text-slate-700">{{ item.shortName }}:</span>
                <span class="font-bold text-slate-900 font-mono">{{ item.amount }} ({{ item.percent }})</span>
              </div>
            </div>
          </div>

          <!-- Disposição Editorial: 1 Hero Card + 4 Balanced Cards -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <!-- Card 1: Hero Principal (Ocupa 2 colunas em desktop) -->
            <div class="md:col-span-2 p-6 rounded-2xl border-2 border-violet-200/90 bg-gradient-to-br from-violet-50/70 via-white to-white shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 transition-all hover:border-violet-300">
              <div class="flex items-start gap-4">
                <div class="w-12 h-12 rounded-xl bg-violet-900 text-white flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                  <Palette :size="24" />
                </div>
                <div class="space-y-1.5">
                  <div class="flex items-center gap-2 flex-wrap">
                    <span class="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                      {{ budgetAllocation[0].phase }}
                    </span>
                    <span class="text-3xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-violet-100 text-violet-900">
                      {{ budgetAllocation[0].tag }}
                    </span>
                  </div>
                  <p class="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl">
                    {{ budgetAllocation[0].description }}
                  </p>
                </div>
              </div>

              <div class="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto shrink-0 pt-3 sm:pt-0 border-t sm:border-t-0 border-violet-100">
                <span class="text-2xl sm:text-3xl font-extrabold text-violet-900 font-mono">{{ budgetAllocation[0].amount }}</span>
                <span class="text-xs font-semibold text-violet-700/80">{{ budgetAllocation[0].percent }} do total</span>
              </div>
            </div>

            <!-- Cards 2 a 5: Grelha Perfeita 2x2 -->
            <div
              v-for="item in budgetAllocation.slice(1)"
              :key="item.phase"
              class="p-5 rounded-2xl border border-slate-200/90 bg-white shadow-xs hover:border-violet-200 hover:shadow-sm transition-all flex flex-col justify-between gap-4"
            >
              <div class="space-y-3">
                <div class="flex items-start justify-between gap-3">
                  <div class="flex items-center gap-2.5">
                    <div class="w-9 h-9 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
                      <component :is="item.icon" :size="18" />
                    </div>
                    <div>
                      <h3 class="text-sm font-bold text-slate-900 leading-snug">{{ item.phase }}</h3>
                      <span class="text-3xs font-semibold uppercase tracking-wider text-slate-600">{{ item.tag }}</span>
                    </div>
                  </div>

                  <div class="text-right shrink-0">
                    <span class="text-base font-bold font-mono text-slate-900 block leading-tight">{{ item.amount }}</span>
                    <span class="text-3xs font-mono font-medium text-slate-600">{{ item.percent }}</span>
                  </div>
                </div>

                <p class="text-xs text-slate-600 leading-relaxed">
                  {{ item.description }}
                </p>
              </div>
            </div>
          </div>

          <!-- Nota de Rigor e Governação Financeira -->
          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200/80 flex items-start gap-3 text-xs text-slate-600 leading-relaxed">
            <Info :size="16" class="text-slate-500 shrink-0 mt-0.5" />
            <div>
              <strong class="text-slate-900">Princípios de Salvaguarda e Sustentabilidade:</strong>
              A proposta exclui a compra supérflua de computadores ou tablets (os participantes utilizam os seus telemóveis do quotidiano) e não aloca fundos a salários ou arrendamento de espaço (o Centro Social é cedido gratuitamente pela Junta de Freguesia de Sermonde), garantindo que 100% do valor chega à comunidade.
            </div>
          </div>
        </section>

        <Separator />

        <!-- ODS Alinhados -->
        <OdsGrid />

      </div>
    </main>
  </div>
</template>
