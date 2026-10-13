<script setup lang="ts">
import { RouterLink } from 'vue-router'
import {
  Church,
  Heart,
  MapPin,
  Calendar,
  Award,
  Sparkles,
  ArrowRight,
  FileText,
  Users,
  CheckCircle2
} from 'lucide-vue-next'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import logoGjs from '@/assets/grupodejovens.png'

import ods3 from '@/assets/ods/03.png'
import ods10 from '@/assets/ods/10.png'
import ods11 from '@/assets/ods/11.png'
import ods17 from '@/assets/ods/17.png'

const milestones = [
  {
    year: 'Diagnóstico',
    title: 'A constatação da solidão no quotidiano da paróquia',
    desc: 'Nas conversas após as celebrações e no contacto com familiares, os jovens perceberam que muitos idosos de Sermonde passavam dias inteiros sem companhia nem apoio com a tecnologia moderna.'
  },
  {
    year: 'Iniciativa',
    title: 'A mobilização do Grupo de Jovens',
    desc: 'Em vez de teorizar, o grupo decidiu criar uma proposta concreta de visitas em duplas com um kit prático de escuta e literacia digital para submeter ao concurso «Atreve-te a Sonhar!», da Diocese do Porto.'
  },
  {
    year: 'Piloto',
    title: 'O compromisso de avançar no terreno',
    desc: 'Com o apoio da paróquia e sob supervisão adulta, o projeto está estruturado para arrancar como piloto em Sermonde, com metas auditadas de 15 jovens voluntários e 10 famílias idosas acompanhadas.'
  }
]

const odsItems = [
  {
    img: ods3,
    title: 'Saúde de Qualidade',
    code: 'ODS 3',
    desc: 'Promoção da saúde mental e redução da solidão involuntária nos seniores.'
  },
  {
    img: ods10,
    title: 'Reduzir as Desigualdades',
    code: 'ODS 10',
    desc: 'Literacia digital inclusiva que aproxima os idosos do mundo contemporâneo.'
  },
  {
    img: ods11,
    title: 'Comunidades Sustentáveis',
    code: 'ODS 11',
    desc: 'Uma freguesia de Sermonde mais unida, coesa e atenta a quem vive sozinho.'
  },
  {
    img: ods17,
    title: 'Parcerias para as Metas',
    code: 'ODS 17',
    desc: 'Cooperação ativa entre Paróquia de Sermonde, Diocese do Porto e famílias.'
  }
]
</script>

<template>
  <div class="bg-white min-h-screen">
    
    <!-- Hero em Formato de Crónica & Masthead Editorial -->
    <header class="py-16 md:py-20 bg-slate-50/70 border-b border-slate-200/80">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          <!-- Coluna Esquerda: A História & A Missão -->
          <div class="lg:col-span-7 space-y-6">
            <div class="space-y-3">
              <div class="flex items-center gap-2 flex-wrap">
                <Badge variant="brand">Paróquia de Sermonde · Diocese do Porto</Badge>
                <Badge variant="outline">Iniciativa Intergeracional</Badge>
              </div>
              
              <h1 class="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Nascido da juventude de Sermonde para a nossa terra.
              </h1>
              
              <p class="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                O <strong class="text-slate-900 font-semibold">EntreNós</strong> não é uma aplicação distante: é uma iniciativa viva do <strong class="text-violet-900 font-semibold">Grupo de Jovens de Sermonde</strong> que une gerações, resgata memórias locais e combate o isolamento através do afeto e da presença humana.
              </p>
            </div>

            <div class="flex flex-wrap items-center gap-3 pt-2">
              <Button as="a" href="/participar" size="lg" class="bg-violet-900 hover:bg-violet-950 text-white font-semibold">
                <span>Juntar-se à Equipa</span>
                <ArrowRight :size="16" />
              </Button>
              <Button as="a" href="/Projeto_EntreNos_Grupo_Jovens_Sermonde.pdf" target="_blank" variant="outline" size="lg" class="text-slate-700 font-semibold">
                <FileText :size="16" />
                <span>Consultar Dossiê Oficial</span>
              </Button>
            </div>
          </div>

          <!-- Coluna Direita: Identidade da Entidade Promotora em Shadcn Card -->
          <div class="lg:col-span-5">
            <Card class="border-slate-300 shadow-sm bg-white">
              <CardHeader class="p-6 pb-4">
                <div class="flex items-center gap-3.5">
                  <div class="w-12 h-12 rounded-xl bg-violet-50 border border-violet-100 flex items-center justify-center overflow-hidden shrink-0">
                    <img :src="logoGjs" alt="Logótipo GJS" class="w-9 h-9 object-contain" />
                  </div>
                  <div>
                    <CardTitle class="text-base font-bold text-slate-900">
                      Grupo de Jovens de Sermonde
                    </CardTitle>
                    <CardDescription class="text-xs text-slate-500">
                      Paróquia de São Pedro de Sermonde
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <Separator />
              <CardContent class="p-6 py-4 space-y-3">
                <div class="flex items-center justify-between text-xs py-1 border-b border-slate-100">
                  <span class="text-slate-500">Localização</span>
                  <span class="font-semibold text-slate-800">Sermonde, Vila Nova de Gaia</span>
                </div>
                <div class="flex items-center justify-between text-xs py-1 border-b border-slate-100">
                  <span class="text-slate-500">Enquadramento</span>
                  <span class="font-semibold text-slate-800">Diocese do Porto (SDPJ)</span>
                </div>
                <div class="flex items-center justify-between text-xs py-1 border-b border-slate-100">
                  <span class="text-slate-500">Concurso</span>
                  <span class="font-semibold text-violet-900">«Atreve-te a Sonhar!» (4.ª Edição)</span>
                </div>
                <div class="flex items-center justify-between text-xs py-1">
                  <span class="text-slate-500">Coordenação</span>
                  <span class="font-semibold text-slate-800">Equipa Jovem + Supervisores Adultos</span>
                </div>
              </CardContent>
            </Card>
          </div>

        </div>
      </div>
    </header>

    <!-- Secção Raízes do Projeto em 3 Marcos (Shadcn Cards) -->
    <section class="py-16 md:py-20 bg-white border-b border-slate-200/80">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div class="max-w-2xl">
          <Badge variant="outline" class="mb-2">Origem e Percurso</Badge>
          <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Como uma inquietação se transformou numa resposta concreta
          </h2>
          <p class="text-sm sm:text-base text-slate-600 mt-2">
            Três momentos que deram vida à proposta comunitária agora em avaliação diocesana.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card
            v-for="m in milestones"
            :key="m.year"
            class="border-slate-200 hover:border-slate-300 transition-all hover:shadow-xs"
          >
            <CardHeader class="p-6 pb-2">
              <Badge variant="brand" class="w-max mb-2 font-mono text-2xs">{{ m.year }}</Badge>
              <CardTitle class="text-base font-bold text-slate-900">{{ m.title }}</CardTitle>
            </CardHeader>
            <CardContent class="p-6 pt-2">
              <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">{{ m.desc }}</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>

    <!-- Secção ODS (Cards Shadcn) -->
    <section class="py-16 md:py-20 bg-slate-50/60">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div class="max-w-2xl">
          <Badge variant="brand" class="mb-2">Alinhamento Global</Badge>
          <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Objetivos de Desenvolvimento Sustentável
          </h2>
          <p class="text-sm sm:text-base text-slate-600 mt-2">
            Uma iniciativa local de freguesia que responde diretamente a metas globais da ONU.
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card
            v-for="ods in odsItems"
            :key="ods.code"
            class="border-slate-200 bg-white hover:border-slate-300 transition-all"
          >
            <CardContent class="p-6 space-y-4">
              <div class="w-14 h-14 rounded-lg overflow-hidden border border-slate-200">
                <img :src="ods.img" :alt="ods.title" class="w-full h-full object-cover" />
              </div>
              <div>
                <Badge variant="outline" class="font-mono text-2xs mb-1.5">{{ ods.code }}</Badge>
                <h4 class="text-sm font-bold text-slate-900">{{ ods.title }}</h4>
                <p class="text-xs text-slate-600 mt-1 leading-relaxed">{{ ods.desc }}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>

  </div>
</template>
