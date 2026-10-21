<script setup lang="ts">
import {
  FileText,
  Download,
  ExternalLink,
  HeartHandshake,
  Smartphone,
  Users
} from 'lucide-vue-next'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { DOSSIER_SECTIONS_FINAL, SITE_INFO } from '@/data/siteContent'

const pdfPath = SITE_INFO.pdfPath

// Pilares baseados estritamente na proposta oficial de 8 páginas (Secções 1 a 5 do PDF)
const corePillars = [
  {
    icon: HeartHandshake,
    title: 'Workshops Intergeracionais Gratuitos',
    desc: 'Quatro workshops por mês durante três meses no Centro Social de Sermonde, dinamizados em articulação com entidades locais parceiras.'
  },
  {
    icon: Smartphone,
    title: 'Oficinas Mensais de Apoio ao Telemóvel',
    desc: 'Apoio descomplicado com smartphones próprios (chamadas, mensagens, segurança), sem retenção de passwords nem configurações financeiras.'
  },
  {
    icon: Users,
    title: 'Reciprocidade e Valorização Comunitária',
    desc: 'Jovens e idosos colaboram e partilham aprendizagens de vida, tradições culturais, música e memórias, fortalecendo os laços em Sermonde.'
  }
]

const dossierSections = DOSSIER_SECTIONS_FINAL
</script>

<template>
  <section class="py-16 md:py-24 bg-slate-50 border-y border-slate-200" aria-labelledby="overview-heading">
    <div class="content-wrap">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 xl:gap-12 items-start">
        
        <!-- Coluna Esquerda: A Essência do Projeto -->
        <div class="lg:col-span-7 space-y-6">
          <div class="space-y-3">
            <div class="flex items-center gap-2 flex-wrap">
              <Badge variant="brand">Secretariado da Pastoral Social</Badge>
              <Badge variant="outline">Diocese do Porto</Badge>
              <Badge variant="secondary">Concurso «Atreve-te a Sonhar!»</Badge>
            </div>

            <h2 id="overview-heading" class="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Uma resposta humana ao isolamento em Sermonde
            </h2>

            <p class="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              O <strong>EntreNós</strong> nasce do Grupo de Jovens de Sermonde como uma candidatura à 4.ª edição do concurso de ideias da Diocese do Porto. Não criamos novas burocracias: aproveitamos as forças existentes na nossa terra para aproximar gerações com dignidade, amizade e paciência.
            </p>
          </div>

          <!-- 3 Pilares Fundamentais do Dossier -->
          <div class="grid grid-cols-1 gap-4 pt-2">
            <div
              v-for="(pillar, idx) in corePillars"
              :key="idx"
              class="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs flex items-start gap-4 transition-all hover:border-violet-300"
            >
              <div class="w-10 h-10 rounded-xl bg-violet-100 text-violet-900 flex items-center justify-center shrink-0 mt-0.5">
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
            </div>
          </div>
        </div>

        <!-- Coluna Direita: Cartão do Documento PDF Oficial da Proposta -->
        <div class="lg:col-span-5">
          <Card class="border-2 border-slate-200 shadow-md bg-white rounded-2xl overflow-hidden sticky top-28">
            <CardHeader class="p-5 sm:p-6 pb-4 bg-gradient-to-br from-violet-50/70 via-white to-slate-50 border-b border-slate-100">
              <div class="flex items-center justify-between gap-2.5">
                <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-violet-950 text-white shadow-2xs whitespace-nowrap shrink-0">
                  <FileText :size="13" class="text-violet-300 shrink-0" />
                  <span><span class="hidden sm:inline">Dossier de </span>Candidatura</span>
                </span>
                <span class="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 whitespace-nowrap shrink-0">
                  <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0"></span>
                  <span>8 páginas · <strong class="font-semibold text-slate-700">PDF<span class="hidden xl:inline"> Oficial</span></strong></span>
                </span>
              </div>

              <div class="pt-3">
                <CardTitle class="text-xl sm:text-2xl font-extrabold text-slate-900">
                  Proposta de Projeto EntreNós
                </CardTitle>
                <CardDescription class="text-sm text-slate-600 mt-1">
                  Encontros e workshops intergeracionais em Sermonde &middot; Grupo de Jovens de Sermonde.
                </CardDescription>
              </div>
            </CardHeader>

            <Separator />

            <!-- Índice Oficial do Dossier (21 Secções) -->
            <CardContent class="p-6 py-4 space-y-3">
              <div class="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-500">
                <span>Secções da Proposta Oficial</span>
                <span class="font-mono">21 Secções</span>
              </div>

              <div class="max-h-[260px] overflow-y-auto space-y-1.5 pr-2 divide-y divide-slate-100 custom-scrollbar">
                <div
                  v-for="item in dossierSections"
                  :key="item.num"
                  class="flex items-center gap-2.5 py-1.5 text-xs text-slate-700"
                >
                  <span class="font-mono font-bold text-violet-950 w-5 shrink-0">{{ item.num }}.</span>
                  <span class="truncate">{{ item.title }}</span>
                </div>
              </div>
            </CardContent>

            <Separator />

            <CardFooter class="p-6 pt-4 flex flex-col gap-2.5">
              <a
                :href="pdfPath"
                target="_blank"
                rel="noopener noreferrer"
                class="w-full py-3 px-4 rounded-xl bg-violet-950 hover:bg-violet-900 text-white font-bold text-sm inline-flex items-center justify-center gap-2 shadow-sm transition-all active:scale-95 cursor-pointer"
              >
                <FileText :size="16" class="text-white" />
                <span class="text-white">Abrir Documento PDF Oficial</span>
                <ExternalLink :size="14" class="text-white opacity-80" />
              </a>

              <a
                :href="pdfPath"
                download="Projeto_EntreNos_Grupo_Jovens_Sermonde.pdf"
                class="w-full py-2.5 px-4 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-all active:scale-95 cursor-pointer"
              >
                <Download :size="14" />
                <span>Descarregar PDF para leitura offline</span>
              </a>
            </CardFooter>
          </Card>
        </div>

      </div>
    </div>
  </section>
</template>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
  width: 5px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: #f1f5f9;
  border-radius: 9999px;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 9999px;
}
.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: #94a3b8;
}
</style>
