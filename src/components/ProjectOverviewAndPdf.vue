<script setup lang="ts">
import {
  FileText,
  Download,
  ExternalLink,
  HeartHandshake,
  Smartphone,
  Users,
  ShieldCheck,
  CheckCircle2,
  ArrowRight
} from 'lucide-vue-next'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'

const pdfPath = '/Projeto_EntreNos_Grupo_Jovens_Sermonde.pdf'

const corePillars = [
  {
    icon: HeartHandshake,
    title: 'Combate à Solidão Sénior',
    desc: 'Visitas regulares em duplas e contacto próximo, quebrando o silêncio da casa através da escuta com respeito e afeto.'
  },
  {
    icon: Smartphone,
    title: 'Literacia Digital Prática',
    desc: 'Apoio descomplicado no telemóvel para aproximar os idosos de familiares distantes, netos e da vida comunitária.'
  },
  {
    icon: Users,
    title: 'Relação Intergeracional Bidirecional',
    desc: 'Os jovens ensinam a tecnologia e acolhem os saberes, vivências e tradições orais que formam a memória de Sermonde.'
  }
]

const dossierChapters = [
  {
    num: '01',
    title: 'Diagnóstico Comunitário',
    desc: 'Levantamento das necessidades reais e isolamento sénior na freguesia'
  },
  {
    num: '02',
    title: 'Metas do Piloto Trimestral',
    desc: 'Mobilização de 15 jovens voluntários e 10 famílias idosas acompanhadas'
  },
  {
    num: '03',
    title: 'Metodologia & Kit EntreNós',
    desc: 'Roteiro de 4 fases de visita, diário de contacto e guia de literacia digital'
  },
  {
    num: '04',
    title: 'Salvaguardas Éticas & RGPD',
    desc: 'Consentimento informado, proteção de dados e acompanhamento paroquial'
  },
  {
    num: '05',
    title: 'Continuidade & Sustentabilidade',
    desc: 'Articulação duradoura com a Paróquia de Sermonde e instituições locais'
  }
]
</script>

<template>
  <section class="py-16 md:py-24 bg-slate-50 border-y border-slate-200" aria-labelledby="overview-heading">
    <div class="content-wrap">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        
        <!-- Coluna Esquerda: A Essência do Projeto em Componentes Shadcn -->
        <div class="lg:col-span-7 space-y-6">
          <div class="space-y-3">
            <div class="flex items-center gap-2 flex-wrap">
              <Badge variant="brand">Candidatura Oficial · Diocese do Porto</Badge>
              <Badge variant="outline">Paróquia de Sermonde</Badge>
            </div>
            
            <h2 id="overview-heading" class="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Estar presente também é cuidar.
            </h2>
            
            <p class="text-base sm:text-lg text-slate-600 leading-relaxed">
              O <strong class="text-slate-900 font-semibold">EntreNós</strong> é uma iniciativa intergeracional criada pelo <strong class="text-violet-900 font-semibold">Grupo de Jovens de Sermonde</strong> para a 4.ª edição do concurso diocesano <em>«Atreve-te a Sonhar!»</em>.
            </p>
          </div>

          <!-- Pilares Estruturados em Cards Shadcn -->
          <div class="grid grid-cols-1 gap-3.5 pt-2">
            <Card
              v-for="pillar in corePillars"
              :key="pillar.title"
              class="border-slate-200 hover:border-violet-300 transition-all hover:shadow-xs"
            >
              <CardContent class="p-4 sm:p-5 flex items-start gap-4">
                <div class="p-2.5 rounded-lg bg-violet-50 text-violet-900 shrink-0 border border-violet-100">
                  <component :is="pillar.icon" :size="20" />
                </div>
                <div class="space-y-1">
                  <h3 class="text-base font-bold text-slate-900 leading-snug">
                    {{ pillar.title }}
                  </h3>
                  <p class="text-sm text-slate-600 leading-relaxed">
                    {{ pillar.desc }}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <!-- Coluna Direita: Cartão do Dossiê em Shadcn Card -->
        <div class="lg:col-span-5">
          <Card class="border-slate-300 shadow-md bg-white">
            <CardHeader class="p-6 pb-4 space-y-3">
              <div class="flex items-center justify-between gap-2 flex-wrap">
                <Badge variant="brand">Dossiê de Candidatura</Badge>
                <div class="flex items-center gap-1.5">
                  <Badge variant="secondary" class="font-mono text-2xs">PDF</Badge>
                  <Badge variant="outline" class="font-mono text-2xs">6 Páginas</Badge>
                  <Badge variant="outline" class="font-mono text-2xs">234 KB</Badge>
                </div>
              </div>

              <div class="pt-1">
                <CardTitle class="text-xl sm:text-2xl font-extrabold text-slate-900">
                  Proposta de Projeto EntreNós
                </CardTitle>
                <CardDescription class="text-sm text-slate-600 mt-1">
                  Rede de proximidade intergeracional para combater o isolamento sénior e promover a literacia digital em Sermonde.
                </CardDescription>
              </div>
            </CardHeader>

            <Separator />

            <!-- Índice do Dossiê -->
            <CardContent class="p-6 py-5 space-y-3.5">
              <div class="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-400">
                <span>Estrutura do Documento</span>
                <span>5 Capítulos</span>
              </div>

              <div class="space-y-2.5">
                <div
                  v-for="chap in dossierChapters"
                  :key="chap.num"
                  class="flex items-start gap-3 p-2 rounded-md hover:bg-slate-50 transition-colors"
                >
                  <span class="font-mono text-xs font-bold text-violet-900 bg-violet-50 px-1.5 py-0.5 rounded border border-violet-100 shrink-0 mt-0.5">
                    {{ chap.num }}
                  </span>
                  <div class="min-w-0">
                    <p class="text-sm font-semibold text-slate-900 leading-snug">
                      {{ chap.title }}
                    </p>
                    <p class="text-xs text-slate-500 leading-normal truncate">
                      {{ chap.desc }}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>

            <Separator />

            <!-- Ações do Cartão em Botões Shadcn -->
            <CardFooter class="p-6 pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
              <Button
                as="a"
                :href="pdfPath"
                target="_blank"
                rel="noopener noreferrer"
                variant="default"
                class="flex-1 bg-violet-900 hover:bg-violet-950 text-white font-semibold inline-flex items-center justify-center gap-2"
              >
                <FileText :size="16" class="text-white" />
                <span class="text-white">Abrir Dossiê Completo</span>
                <ExternalLink :size="14" class="text-white/80" />
              </Button>

              <Button
                as="a"
                :href="pdfPath"
                download="Projeto_EntreNos_Grupo_Jovens_Sermonde.pdf"
                variant="outline"
                class="font-semibold text-slate-700 inline-flex items-center justify-center gap-2"
              >
                <Download :size="16" />
                <span>Descarregar PDF</span>
              </Button>
            </CardFooter>
          </Card>

          <p class="mt-3 text-center text-xs text-slate-500 flex items-center justify-center gap-1.5">
            <CheckCircle2 :size="13" class="text-emerald-600" />
            <span>Documento oficial elaborado pelo Grupo de Jovens de Sermonde (Outubro 2026).</span>
          </p>
        </div>

      </div>
    </div>
  </section>
</template>
