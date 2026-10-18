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
  Sparkles,
  ExternalLink,
  Target,
  Banknote,
  Leaf,
  MapPin,
  Building
} from 'lucide-vue-next'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import OdsGrid from '@/components/OdsGrid.vue'
import CommunityPartners from '@/components/CommunityPartners.vue'
import logoGjs from '@/assets/grupodejovens.png'
import { SITE_INFO, OFFICIAL_PHASES, PRIZE_BUDGET_ITEMS, KIT_ENTRENOS_ELEMENTS } from '@/data/siteContent'

const projectPhases = OFFICIAL_PHASES
const budgetItems = PRIZE_BUDGET_ITEMS
const kitElements = KIT_ENTRENOS_ELEMENTS
const churchMapsUrl = SITE_INFO.mapsUrl
</script>

<template>
  <div class="space-y-16 py-10 md:py-16">
    
    <!-- Hero / Apresentação Institucional -->
    <header class="content-wrap">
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
            <Separator />
            <CardContent class="p-6 space-y-3 text-xs text-slate-700 leading-relaxed">
              <p>
                Grupo informal de jovens paroquiais que concebeu e coordena esta candidatura à 4.ª edição do concurso <em>«Atreve-te a Sonhar!»</em>.
              </p>
              <div class="pt-2 border-t border-slate-100 flex items-center justify-between text-slate-500 font-mono text-2xs">
                <span>LOCALIZAÇÃO:</span>
                <span class="font-bold text-slate-700">SERMONDE, VN GAIA</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </header>

    <Separator />

    <!-- O Espaço e as 4 Entidades Parceiras Confirmadas -->
    <section class="content-wrap space-y-8">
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
    <section class="content-wrap space-y-8">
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

    <!-- Orçamento Proposto: 1.500 € (Secção 11 do PDF) -->
    <section class="content-wrap space-y-8">
      <div class="max-w-3xl space-y-2">
        <Badge variant="brand">Transparência Financeira</Badge>
        <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Orçamento proposto para o prémio (1.500 €)
        </h2>
        <p class="text-slate-600 text-sm sm:text-base leading-relaxed">
          Aplicação responsável em 5 rubricas diretas para o ciclo piloto de 3 meses, sem compra supérflua de computadores nem encargos com rendas.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <Card
          v-for="item in budgetItems"
          :key="item.phase"
          class="border-slate-200 bg-slate-50/50 flex flex-col justify-between"
        >
          <CardHeader class="p-5 pb-3 space-y-1.5">
            <div class="flex items-center justify-between">
              <Badge variant="secondary" class="text-2xs font-mono font-bold">{{ item.phase }}</Badge>
              <span class="font-mono font-bold text-base text-violet-900">{{ item.amount }}</span>
            </div>
          </CardHeader>
          <CardContent class="p-5 pt-0 text-xs sm:text-sm text-slate-600 leading-relaxed">
            {{ item.description }}
          </CardContent>
        </Card>
      </div>
    </section>

    <Separator />

    <!-- ODS Alinhados -->
    <OdsGrid />

  </div>
</template>
