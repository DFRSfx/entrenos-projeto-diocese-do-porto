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
  CheckCircle2,
  Euro,
  Leaf
} from 'lucide-vue-next'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import logoGjs from '@/assets/grupodejovens.png'
import { PRIZE_BUDGET_ITEMS } from '@/data/siteContent'

import ods3 from '@/assets/ods/03.png'
import ods4 from '@/assets/ods/04.png'
import ods10 from '@/assets/ods/10.png'
import ods11 from '@/assets/ods/11.png'
import ods17 from '@/assets/ods/17.png'

// Três marcos baseados estritamente nas secções 1, 2 e 8 do PDF oficial
const milestones = [
  {
    phase: 'Enquadramento',
    title: 'Combate à solidão e exclusão digital',
    desc: 'Na comunidade de Sermonde existem pessoas idosas que vivem sozinhas, têm pouco contacto regular ou sentem dificuldades na utilização do telemóvel e dos serviços digitais, gerando pobreza relacional e de acesso.'
  },
  {
    phase: 'Mobilização',
    title: 'Jovens voluntários com organização segura',
    desc: 'O Grupo de Jovens de Sermonde concebeu uma proposta concreta para aproximar jovens voluntários, instituições sociais, paróquia e entidades locais, submetida ao concurso «Atreve-te a Sonhar!» (4.ª edição).'
  },
  {
    phase: 'Projeto-Piloto',
    title: 'Metas auditadas em Sermonde (3 meses)',
    desc: 'Implementação de um piloto de 3 meses em Sermonde com 15 jovens voluntários, 10 pessoas idosas acompanhadas, 100 a 120 momentos de contacto, 4 sessões de inclusão digital e pelo menos 1 parceria local.'
  }
]

// Os 5 ODS oficiais descritos na Secção 10 (Página 4 do PDF)
const odsItems = [
  {
    img: ods10,
    title: 'Redução das desigualdades',
    code: 'ODS 10',
    desc: 'Reduz a exclusão social e digital, garantindo apoio a quem tem dificuldades no acesso a serviços e informação.'
  },
  {
    img: ods3,
    title: 'Saúde de qualidade e bem-estar',
    code: 'ODS 3',
    desc: 'Combate a solidão e promove relações sociais, acompanhamento e bem-estar.'
  },
  {
    img: ods4,
    title: 'Educação de qualidade',
    code: 'ODS 4',
    desc: 'Promove literacia digital e aprendizagem ao longo da vida.'
  },
  {
    img: ods11,
    title: 'Cidades e comunidades sustentáveis',
    code: 'ODS 11',
    desc: 'Fortalece redes de apoio e cria comunidades mais inclusivas.'
  },
  {
    img: ods17,
    title: 'Parcerias',
    code: 'ODS 17',
    desc: 'Junta jovens, instituições, paróquias, famílias e entidades locais.'
  }
]
</script>

<template>
  <div class="bg-white min-h-screen">
    
    <!-- Hero Editorial Institucional -->
    <header class="py-14 md:py-20 bg-slate-50 border-b border-slate-200">
      <div class="content-wrap">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          <!-- Coluna Esquerda: A História & A Missão -->
          <div class="lg:col-span-7 space-y-6">
            <div class="space-y-3">
              <div class="flex items-center gap-2 flex-wrap">
                <Badge variant="brand">Secretariado da Pastoral Social · Diocese do Porto</Badge>
                <Badge variant="outline">Paróquia de Sermonde (São Pedro)</Badge>
              </div>
              
              <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Nascido da juventude de Sermonde para a nossa terra.
              </h1>
              
              <p class="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                O <strong class="text-slate-900 font-semibold">EntreNós</strong> é uma proposta de intervenção comunitária do <strong class="text-violet-900 font-semibold">Grupo de Jovens de Sermonde</strong> para combater a solidão e a exclusão digital de pessoas idosas, colocando o contacto humano no centro e utilizando a tecnologia como instrumento simples e seguro.
              </p>
            </div>

            <div class="flex flex-wrap items-center gap-3 pt-2">
              <Button as="a" href="/participar" size="lg" class="bg-violet-900 hover:bg-violet-950 text-white font-semibold inline-flex items-center gap-2">
                <span class="text-white">Juntar-se à Equipa</span>
                <ArrowRight :size="16" class="text-white" />
              </Button>
              <Button as="a" href="/Projeto_EntreNos_Grupo_Jovens_Sermonde.pdf" target="_blank" variant="outline" size="lg" class="text-slate-700 font-semibold">
                <FileText :size="16" />
                <span>Consultar Dossiê Oficial (PDF)</span>
              </Button>
            </div>
          </div>

          <!-- Coluna Direita: Identificação Oficial do Candidato (Página 2 do PDF) -->
          <div class="lg:col-span-5">
            <Card class="border-slate-300 shadow-sm bg-white">
              <CardHeader class="p-6 pb-4">
                <div class="flex items-center gap-3.5">
                  <div class="w-12 h-12 rounded-xl bg-violet-50 border border-violet-100 flex items-center justify-center overflow-hidden shrink-0">
                    <img :src={logoGjs} alt="Logótipo Grupo de Jovens de Sermonde" class="w-9 h-9 object-contain" />
                  </div>
                  <div>
                    <CardTitle class="text-base font-bold text-slate-900">
                      Grupo de Jovens de Sermonde
                    </CardTitle>
                    <CardDescription class="text-xs text-slate-500">
                      Paróquia de Sermonde (São Pedro)
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <Separator />
              <CardContent class="p-6 py-4 space-y-3">
                <div class="flex items-center justify-between text-xs py-1 border-b border-slate-100">
                  <span class="text-slate-500">Grupo candidato</span>
                  <span class="font-semibold text-slate-800">Grupo de Jovens de Sermonde</span>
                </div>
                <div class="flex items-center justify-between text-xs py-1 border-b border-slate-100">
                  <span class="text-slate-500">Paróquia</span>
                  <span class="font-semibold text-slate-800">Paróquia de Sermonde (São Pedro)</span>
                </div>
                <div class="flex items-center justify-between text-xs py-1 border-b border-slate-100">
                  <span class="text-slate-500">Comunidade</span>
                  <span class="font-semibold text-slate-800">Sermonde (Vila Nova de Gaia)</span>
                </div>
                <div class="flex items-center justify-between text-xs py-1 border-b border-slate-100">
                  <span class="text-slate-500">Concurso</span>
                  <span class="font-semibold text-violet-900">«Atreve-te a Sonhar!» — 4.ª edição</span>
                </div>
                <div class="flex items-center justify-between text-xs py-1 border-b border-slate-100">
                  <span class="text-slate-500">Organização</span>
                  <span class="font-semibold text-slate-800">Secretariado da Pastoral Social</span>
                </div>
                <div class="flex items-center justify-between text-xs py-1">
                  <span class="text-slate-500">Contacto</span>
                  <span class="font-semibold text-violet-900">paroquia@sermonde.pt</span>
                </div>
              </CardContent>
            </Card>
          </div>

        </div>
      </div>
    </header>

    <!-- Secção Raízes do Projeto em 3 Marcos do PDF -->
    <section class="py-16 md:py-20 bg-white border-b border-slate-200">
      <div class="content-wrap space-y-10">
        <div class="max-w-2xl">
          <Badge variant="outline" class="mb-2">Estrutura da Proposta</Badge>
          <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Como o EntreNós responde ao isolamento na nossa comunidade
          </h2>
          <p class="text-sm sm:text-base text-slate-600 mt-2">
            A iniciativa combina contacto humano, instituição de referência e apoio digital simples, sem substituir as respostas profissionais das instituições sociais.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card
            v-for="m in milestones"
            :key="m.phase"
            class="border-slate-200 hover:border-slate-300 transition-all hover:shadow-xs"
          >
            <CardHeader class="p-6 pb-2">
              <Badge variant="brand" class="w-max mb-2 font-mono text-2xs">{{ m.phase }}</Badge>
              <CardTitle class="text-base font-bold text-slate-900">{{ m.title }}</CardTitle>
            </CardHeader>
            <CardContent class="p-6 pt-2">
              <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">{{ m.desc }}</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>

    <!-- Secção Utilização do Prémio (1.500 €) — Página 5, Secção 12 do PDF Oficial -->
    <section class="py-16 md:py-20 bg-slate-50 border-b border-slate-200">
      <div class="content-wrap space-y-10">
        <div class="max-w-3xl">
          <Badge variant="brand" class="mb-2">Orçamento do Projeto-Piloto</Badge>
          <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Utilização do Prémio de 1.500 € (Secção 12 do PDF)
          </h2>
          <p class="text-sm sm:text-base text-slate-600 mt-2">
            A aplicação das verbas será articulada com o acompanhamento do Secretariado da Pastoral Social e com as diferentes fases do projeto.
          </p>
        </div>

        <Card class="border-slate-300 shadow-sm bg-white overflow-hidden">
          <CardHeader class="p-6 pb-4">
            <div class="flex items-center justify-between flex-wrap gap-2">
              <CardTitle class="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Euro :size="20" class="text-violet-900" />
                <span>Distribuição Orçamental Prevista</span>
              </CardTitle>
              <Badge variant="success" class="text-sm font-bold font-mono">Total: 1.500 €</Badge>
            </div>
            <CardDescription class="text-xs text-slate-500 mt-1">
              Valores estritamente conforme a candidatura oficial submetida à Diocese do Porto.
            </CardDescription>
          </CardHeader>
          <Separator />
          <CardContent class="p-0">
            <div class="divide-y divide-slate-100">
              <div
                v-for="item in PRIZE_BUDGET_ITEMS"
                :key="item.phase"
                class="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50 transition-colors"
              >
                <div>
                  <h4 class="text-sm font-bold text-slate-900">{{ item.phase }}</h4>
                  <p class="text-xs text-slate-600 mt-0.5">{{ item.description }}</p>
                </div>
                <span class="text-sm font-bold font-mono text-violet-950 bg-violet-50 px-3 py-1 rounded-md border border-violet-100 shrink-0 self-start sm:self-auto">
                  {{ item.amount }}
                </span>
              </div>
            </div>
          </CardContent>
          <CardFooter class="p-4 sm:p-5 bg-slate-50 border-t border-slate-200 text-xs text-slate-600">
            Os equipamentos serão adquiridos de acordo com as necessidades identificadas pela entidade parceira (aprox. 3 computadores portáteis ou tablets recondicionados).
          </CardFooter>
        </Card>
      </div>
    </section>

    <!-- Secção ODS & Laudato Si (Página 4, Secção 10 do PDF Oficial) -->
    <section class="py-16 md:py-20 bg-white">
      <div class="content-wrap space-y-10">
        <div class="max-w-2xl">
          <Badge variant="brand" class="mb-2">ODS & Laudato Si</Badge>
          <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Contributo para os Objetivos de Desenvolvimento Sustentável
          </h2>
          <p class="text-sm sm:text-base text-slate-600 mt-2">
            Alinhamento oficial do projeto com a agenda global e com a encíclica Laudato Si da Igreja Católica.
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          <Card
            v-for="ods in odsItems"
            :key="ods.code"
            class="border-slate-200 bg-white hover:border-slate-300 transition-all flex flex-col"
          >
            <CardContent class="p-5 space-y-3.5 flex-1 flex flex-col">
              <div class="w-12 h-12 rounded-lg overflow-hidden border border-slate-200 shrink-0">
                <img :src="ods.img" :alt="ods.title" class="w-full h-full object-cover" />
              </div>
              <div class="flex-1 flex flex-col">
                <Badge variant="outline" class="font-mono text-2xs mb-1.5 w-max">{{ ods.code }}</Badge>
                <h4 class="text-sm font-bold text-slate-900 leading-snug">{{ ods.title }}</h4>
                <p class="text-xs text-slate-600 mt-1 leading-relaxed flex-1">{{ ods.desc }}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <!-- Bloco Laudato Si -->
        <Card class="border-emerald-200 bg-emerald-50/50">
          <CardContent class="p-6 flex items-start gap-4">
            <div class="p-2.5 rounded-lg bg-emerald-100 text-emerald-800 shrink-0">
              <Leaf :size="22" />
            </div>
            <div class="space-y-1">
              <h4 class="text-base font-bold text-emerald-950">Relação com os Objetivos Laudato Si</h4>
              <p class="text-xs sm:text-sm text-emerald-900 leading-relaxed">
                O projeto está também relacionado com os Objetivos Laudato Si, especialmente com o cuidado dos mais vulneráveis, o clamor dos pobres, a construção de comunidades participativas e a promoção de estilos de vida mais solidários. A reutilização de equipamentos contribui para uma utilização mais responsável dos recursos e para a redução do desperdício tecnológico.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>

  </div>
</template>
