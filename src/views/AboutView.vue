<script setup lang="ts">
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
  MapPin
} from 'lucide-vue-next'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import OdsGrid from '@/components/OdsGrid.vue'
import CommunityPartners from '@/components/CommunityPartners.vue'
import logoGjs from '@/assets/grupodejovens.png'
import { SITE_INFO } from '@/data/siteContent'

// Metodologia em 4 fases sequenciais da Secção 9 do PDF oficial
const projectPhases = [
  {
    phase: 'Fase 1',
    name: 'Preparação',
    desc: 'Constituição da equipa de jovens voluntários, contacto inicial com instituições e parceiros locais, formação inicial em salvaguardas e escuta ativa, e aquisição dos materiais e equipamentos básicos necessários.'
  },
  {
    phase: 'Fase 2',
    name: 'Organização',
    desc: 'Sinalização e validação das pessoas idosas beneficiárias em estreita articulação com a paróquia e entidades parceiras, emparelhamento em duplas e agendamento dos primeiros contactos presenciais.'
  },
  {
    phase: 'Fase 3',
    name: 'Execução',
    desc: 'Visitas domiciliárias regulares de apoio humano e sessões práticas e pacientes de inclusão digital ao longo do trimestre de implementação.'
  },
  {
    phase: 'Fase 4',
    name: 'Avaliação',
    desc: 'Aplicação de inquéritos de satisfação simples aos voluntários e aos idosos, elaboração do relatório final de impacto e consolidação do Kit EntreNós para continuidade paroquial e partilha diocesana.'
  }
]

// Tabela orçamental exata da Secção 12 do PDF (Prémio Concurso 1.500 €)
const budgetItems = [
  { cat: 'Preparação', amount: '200 €', desc: 'Materiais de divulgação, formação e arranque' },
  { cat: 'Implementação', amount: '500 €', desc: 'Atividades, visitas e deslocações locais' },
  { cat: 'Inclusão digital', amount: '450 €', desc: 'Computadores portáteis e/ou tablets recondicionados (cerca de 3 equipamentos para aprendizagem e contacto)' },
  { cat: 'Avaliação', amount: '150 €', desc: 'Sessão final comunitária e relatório de impacto' },
  { cat: 'Reserva', amount: '200 €', desc: 'Imprevistos e fundo de maneio de segurança' }
]

// 5 Componentes do Kit EntreNós (Secções 4 e 13 do PDF)
const kitElements = [
  { title: 'Guia de implementação', desc: 'Passo a passo organizado para replicar a iniciativa noutras paróquias da Diocese do Porto.' },
  { title: 'Formulários simples', desc: 'Fichas práticas de inscrição de voluntários e sinalização de idosos.' },
  { title: 'Regras de segurança', desc: 'Diretrizes de salvaguarda, RGPD e limites claros de atuação para voluntários.' },
  { title: 'Materiais de formação', desc: 'Conteúdos sobre escuta ativa, combate ao isolamento e paciência pedagógica digital.' },
  { title: 'Modelo de avaliação', desc: 'Questionários e indicadores para medir o impacto comunitário.' }
]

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
              O <strong class="text-slate-900 font-semibold">EntreNós</strong> é uma proposta de intervenção comunitária do <a :href="SITE_INFO.gjsUrl" target="_blank" rel="noopener noreferrer" class="text-violet-900 hover:text-violet-700 underline font-semibold" title="Visitar página do Grupo de Jovens de Sermonde (abre num novo separador)">Grupo de Jovens de Sermonde</a> para combater a solidão e a exclusão digital de pessoas idosas, colocando o contacto humano no centro e utilizando a tecnologia como instrumento simples e seguro.
            </p>
          </div>

          <div class="flex flex-wrap items-center gap-3 pt-2">
            <Button as="a" href="/participar#inscricao" size="lg" class="bg-violet-900 hover:bg-violet-950 text-white font-semibold inline-flex items-center gap-2">
              <span class="text-white">Juntar-se à Equipa</span>
              <ArrowRight :size="16" class="text-white" aria-hidden="true" />
            </Button>
            <Button
              as="a"
              href="/Projeto_EntreNos_Grupo_Jovens_Sermonde.pdf"
              target="_blank"
              variant="outline"
              size="lg"
              class="text-slate-700 font-semibold"
              aria-label="Consultar Dossiê Oficial em formato PDF (abre num novo separador)"
            >
              <FileText :size="16" aria-hidden="true" />
              <span>Consultar Dossiê Oficial (PDF)</span>
              <span class="sr-only">(abre num novo separador)</span>
            </Button>
          </div>
        </div>

        <!-- Coluna Direita: Identificação Oficial do Candidato (Página 2 do PDF) -->
        <div class="lg:col-span-5">
          <Card class="border-slate-300 shadow-sm bg-white">
            <CardHeader class="p-6 pb-4">
              <div class="flex items-center gap-3.5">
                <a
                  :href="SITE_INFO.gjsUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="w-12 h-12 rounded-xl bg-violet-50 flex items-center justify-center p-2 border border-violet-100 shrink-0 hover:scale-105 hover:border-violet-300 transition-all"
                  title="Visitar página do Grupo de Jovens de Sermonde (abre num novo separador)"
                >
                  <img :src="logoGjs" alt="Logótipo Grupo de Jovens de Sermonde" class="w-full h-full object-contain" />
                </a>
                <div>
                  <Badge variant="outline" class="font-mono text-2xs mb-1">Candidato Oficial (PDF)</Badge>
                  <a
                    :href="SITE_INFO.gjsUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="group flex items-center gap-1.5 hover:text-violet-700 transition-colors"
                    title="Visitar página do Grupo de Jovens de Sermonde (abre num novo separador)"
                  >
                    <CardTitle class="text-lg font-bold text-slate-900 group-hover:text-violet-700 transition-colors">Grupo de Jovens de Sermonde</CardTitle>
                    <ExternalLink :size="13" class="text-slate-400 group-hover:text-violet-700 opacity-70 group-hover:opacity-100 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </CardHeader>
            <Separator />
            <CardContent class="p-6 space-y-4 text-xs sm:text-sm text-slate-700">
              <div class="space-y-1">
                <span class="font-bold text-slate-900 block">Enquadramento Paroquial</span>
                <p class="text-slate-600">Paróquia de Sermonde, concelho de Vila Nova de Gaia, Diocese do Porto.</p>
                <div class="pt-0.5">
                  <a
                    :href="churchMapsUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="text-violet-700 hover:text-violet-900 inline-flex items-center gap-1 font-medium group"
                    title="Ver localização da Igreja Paroquial de Sermonde no Google Maps"
                  >
                    <MapPin :size="13" class="text-violet-600 shrink-0" aria-hidden="true" />
                    <span class="underline underline-offset-2">Igreja Paroquial de Sermonde · R. Igreja, 4415-106 Sermonde</span>
                    <ExternalLink :size="11" class="opacity-70 group-hover:opacity-100 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div class="space-y-1">
                <span class="font-bold text-slate-900 block">Concurso Diocesano</span>
                <p class="text-slate-600">
                  4.ª edição do concurso de ideias <em>«Atreve-te a Sonhar!»</em>, promovido pelo <strong>Secretariado da Pastoral Social da Diocese do Porto</strong>.
                </p>
              </div>

              <div class="space-y-1">
                <span class="font-bold text-slate-900 block">Contacto Oficial de Coordenação</span>
                <p class="text-slate-600"><strong>paroquia@sermonde.pt</strong> (Paróquia de Sermonde)</p>
              </div>

              <div class="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span>Dossiê formal</span>
                <span class="font-mono font-semibold text-violet-900">6 páginas A4</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </header>

    <!-- As 4 Fases Metodológicas do Projeto (Secção 9 do PDF) -->
    <section class="content-wrap space-y-8" aria-labelledby="phases-title">
      <div class="max-w-2xl">
        <Badge variant="outline" class="mb-2">Secção 9 do PDF</Badge>
        <h2 id="phases-title" class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Metodologia e Fases de Execução
        </h2>
        <p class="text-sm sm:text-base text-slate-600 mt-2">
          Estrutura em 4 etapas bem delimitadas com supervisão comunitária e paroquial.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card
          v-for="phase in projectPhases"
          :key="phase.phase"
          class="border-slate-200 bg-white hover:border-violet-300 transition-all hover:shadow-xs"
        >
          <CardHeader class="p-6 pb-2">
            <Badge variant="brand" class="w-max mb-2 font-mono text-xs">{{ phase.phase }}</Badge>
            <CardTitle class="text-lg font-bold text-slate-900">{{ phase.name }}</CardTitle>
          </CardHeader>
          <CardContent class="p-6 pt-2">
            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">{{ phase.desc }}</p>
          </CardContent>
        </Card>
      </div>
    </section>

    <!-- O Orçamento Oficial de 1.500 € (Secção 12 do PDF) -->
    <section class="content-wrap space-y-8" aria-labelledby="budget-title">
      <div class="max-w-2xl">
        <Badge variant="brand" class="mb-2">Secção 12 do PDF</Badge>
        <h2 id="budget-title" class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Utilização do Prémio Concurso (1.500 € Orçamentados)
        </h2>
        <p class="text-sm sm:text-base text-slate-600 mt-2">
          Caso o projeto seja premiado no concurso <em>«Atreve-te a Sonhar!»</em>, o montante total de 1.500 € será rigorosamente canalizado para o arranque e consolidação do piloto:
        </p>
      </div>

      <Card class="border-slate-300 shadow-sm bg-white overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-left text-sm" role="table">
            <caption class="sr-only">Discriminação orçamental do prémio oficial de 1.500 euros</caption>
            <thead class="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-700 uppercase tracking-wider">
              <tr>
                <th scope="col" class="py-3 px-6">Categoria</th>
                <th scope="col" class="py-3 px-6 text-right">Valor Previsto</th>
                <th scope="col" class="py-3 px-6">Descrição e Finalidade Formal (PDF)</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 text-slate-700 text-xs sm:text-sm">
              <tr v-for="item in budgetItems" :key="item.cat" class="hover:bg-slate-50/80 transition-colors">
                <td class="py-3.5 px-6 font-semibold text-slate-900">{{ item.cat }}</td>
                <td class="py-3.5 px-6 font-mono font-bold text-violet-900 text-right whitespace-nowrap">{{ item.amount }}</td>
                <td class="py-3.5 px-6 text-slate-600">{{ item.desc }}</td>
              </tr>
              <tr class="bg-violet-50/60 font-bold border-t-2 border-violet-200">
                <td class="py-4 px-6 text-slate-900">Total Orçamentado</td>
                <td class="py-4 px-6 font-mono text-violet-950 text-right text-base whitespace-nowrap">1.500 €</td>
                <td class="py-4 px-6 text-violet-900 text-xs font-semibold">Valor total do prémio da 4.ª edição do concurso</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>
    </section>

    <!-- O Kit EntreNós de Replicabilidade (Secções 4 e 13 do PDF) -->
    <section class="content-wrap space-y-8" aria-labelledby="kit-title">
      <div class="max-w-2xl">
        <Badge variant="outline" class="mb-2">Secções 4 e 13 do PDF</Badge>
        <h2 id="kit-title" class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          O «Kit EntreNós» e a Partilha Diocesana
        </h2>
        <p class="text-sm sm:text-base text-slate-600 mt-2">
          O projeto foi concebido para não morrer na teoria nem ficar fechado. O modelo será documentado e disponibilizado para que outras paróquias da Diocese do Porto possam implementá-lo facilmente.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
        <Card
          v-for="elem in kitElements"
          :key="elem.title"
          class="border-slate-200 bg-white hover:border-slate-300 transition-all hover:shadow-xs"
        >
          <CardHeader class="p-5 pb-2">
            <div class="w-8 h-8 rounded-lg bg-violet-50 text-violet-900 flex items-center justify-center mb-2 border border-violet-100">
              <CheckCircle2 :size="16" aria-hidden="true" />
            </div>
            <CardTitle class="text-sm font-bold text-slate-900">{{ elem.title }}</CardTitle>
          </CardHeader>
          <CardContent class="p-5 pt-0">
            <p class="text-xs text-slate-600 leading-relaxed">{{ elem.desc }}</p>
          </CardContent>
        </Card>
      </div>
    </section>

    <!-- Entidades Parceiras & Rede Comunitária de Sermonde -->
    <CommunityPartners />

    <!-- Alinhamento com ODS e Laudato Si (Secção 10 do PDF) -->
    <section class="content-wrap space-y-6" aria-labelledby="ods-title">
      <div class="max-w-2xl">
        <Badge variant="secondary" class="mb-2">Secção 10 do PDF</Badge>
        <h2 id="ods-title" class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Contributo para os ODS e Laudato Si'
        </h2>
        <p class="text-sm sm:text-base text-slate-600 mt-2">
          O EntreNós responde aos Objetivos de Desenvolvimento Sustentável da ONU e acolhe a visão da ecologia integral da Igreja Católica:
        </p>
      </div>

      <OdsGrid />
    </section>

  </div>
</template>
