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

// Pilares baseados estritamente nas secções 1, 2, 3 e 4 do PDF oficial
const corePillars = [
  {
    icon: HeartHandshake,
    title: 'Combate à Solidão e Exclusão Social',
    desc: 'Visitas, companhia, caminhadas e atividades intergeracionais que quebram o isolamento através de relações de afeto e confiança.'
  },
  {
    icon: Smartphone,
    title: 'Apoio e Inclusão Digital Prática',
    desc: 'Ajuda descomplicada com telemóveis, chamadas, serviços online e segurança digital para promover a autonomia das pessoas idosas.'
  },
  {
    icon: Users,
    title: 'Relação Intergeracional Bidirecional',
    desc: 'Os jovens apoiam as pessoas idosas, mas também aprendem com as suas histórias, conhecimentos e experiências de vida.'
  }
]

// As 15 secções oficiais do documento de candidatura de 6 páginas
const dossierSections = [
  { num: '01', title: 'Enquadramento & Missão' },
  { num: '02', title: 'Problema Identificado na Comunidade' },
  { num: '03', title: 'Solução Proposta (Apoio Humano e Digital)' },
  { num: '04', title: 'O que distingue o EntreNós & Kit EntreNós' },
  { num: '05', title: 'Objetivo Geral e Objetivos Específicos' },
  { num: '06', title: 'Segurança, Menores e Acompanhamento' },
  { num: '07', title: 'Público-alvo (Idosos e Jovens 13–30 anos)' },
  { num: '08', title: 'Metas do Piloto (15 Jovens, 10 Idosos, 3 Meses)' },
  { num: '09', title: 'As 4 Fases de Implementação' },
  { num: '10', title: 'Contributo para os ODS e Laudato Si' },
  { num: '11', title: 'Critérios de Avaliação do Concurso' },
  { num: '12', title: 'Utilização do Prémio (1.500 € orçamentados)' },
  { num: '13', title: 'Avaliação de Impacto e Indicadores' },
  { num: '14', title: 'Sustentabilidade e Continuidade' },
  { num: '15', title: 'Conclusão' }
]
</script>

<template>
  <section class="py-16 md:py-24 bg-slate-50 border-y border-slate-200" aria-labelledby="overview-heading">
    <div class="content-wrap">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        
        <!-- Coluna Esquerda: A Essência do Projeto -->
        <div class="lg:col-span-7 space-y-6">
          <div class="space-y-3">
            <div class="flex items-center gap-2 flex-wrap">
              <Badge variant="brand">Secretariado da Pastoral Social</Badge>
              <Badge variant="outline">Diocese do Porto</Badge>
              <Badge variant="secondary">Paróquia de Sermonde (São Pedro)</Badge>
            </div>
            
            <h2 id="overview-heading" class="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Estar presente também é cuidar.
            </h2>
            
            <p class="text-base sm:text-lg text-slate-600 leading-relaxed">
              O <strong class="text-slate-900 font-semibold">EntreNós</strong> é uma proposta de intervenção comunitária concebida pelo <strong class="text-violet-900 font-semibold">Grupo de Jovens de Sermonde</strong> para a 4.ª edição do concurso de ideias <em>«Atreve-te a Sonhar!»</em>, promovido pelo Secretariado da Pastoral Social da Diocese do Porto.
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
                <Badge variant="brand">Dossiê de Candidatura Oficial</Badge>
                <div class="flex items-center gap-1.5">
                  <Badge variant="secondary" class="font-mono text-2xs">PDF Oficial</Badge>
                  <Badge variant="outline" class="font-mono text-2xs">6 Páginas</Badge>
                </div>
              </div>

              <div class="pt-1">
                <CardTitle class="text-xl sm:text-2xl font-extrabold text-slate-900">
                  Proposta de Projeto EntreNós
                </CardTitle>
                <CardDescription class="text-sm text-slate-600 mt-1">
                  Rede de proximidade para combater a solidão e a exclusão digital · Paróquia de Sermonde (São Pedro).
                </CardDescription>
              </div>
            </CardHeader>

            <Separator />

            <!-- Índice Oficial do Dossiê (15 Secções) -->
            <CardContent class="p-6 py-4 space-y-3">
              <div class="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-400">
                <span>Secções do Documento Oficial</span>
                <span>15 Secções</span>
              </div>

              <div class="max-h-[260px] overflow-y-auto space-y-1.5 pr-1 divide-y divide-slate-100">
                <div
                  v-for="item in dossierSections"
                  :key="item.num"
                  class="flex items-center gap-2.5 py-1.5 text-xs text-slate-700"
                >
                  <span class="font-mono font-bold text-violet-900 w-5 shrink-0">{{ item.num }}.</span>
                  <span class="truncate">{{ item.title }}</span>
                </div>
              </div>
            </CardContent>

            <Separator />

            <CardFooter class="p-6 pt-4 flex flex-col gap-2.5">
              <Button
                as="a"
                :href="pdfPath"
                target="_blank"
                size="lg"
                class="w-full bg-violet-900 hover:bg-violet-950 text-white font-bold inline-flex items-center justify-center gap-2"
              >
                <FileText :size="16" class="text-white" />
                <span class="text-white">Abrir Documento PDF Oficial</span>
                <ExternalLink :size="14" class="text-white opacity-80" />
              </Button>

              <Button
                as="a"
                :href="pdfPath"
                download="Projeto_EntreNos_Grupo_Jovens_Sermonde.pdf"
                variant="outline"
                size="sm"
                class="w-full text-slate-700 text-xs font-semibold inline-flex items-center justify-center gap-1.5"
              >
                <Download :size="14" />
                <span>Descarregar PDF para leitura offline</span>
              </Button>
            </CardFooter>
          </Card>
        </div>

      </div>
    </div>
  </section>
</template>
