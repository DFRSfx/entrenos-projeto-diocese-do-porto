<script setup lang="ts">
import { RouterLink } from 'vue-router'
import {
  ShieldCheck,
  Lock,
  Users,
  FileCheck,
  HeartHandshake,
  CheckCircle2,
  AlertTriangle,
  FileText,
  PhoneCall,
  ArrowRight,
  UserCheck,
  Sparkle
} from 'lucide-vue-next'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'

const trianglePillars = [
  {
    target: 'Para os Seniores e Famílias',
    icon: HeartHandshake,
    title: 'Respeito absoluto pela intimidade do lar',
    accent: '#4c1d95',
    bg: '#f5f3ff',
    points: [
      'Visita prévia de apresentação com a coordenação paroquial',
      'Consentimento informado por escrito antes da primeira visita',
      'Direito de suspender ou reagendar encontros em qualquer altura',
      'Proibição estrita de pedidos monetários, donativos ou chaves'
    ]
  },
  {
    target: 'Para os Jovens Voluntários',
    icon: Users,
    title: 'Ambiente seguro e acompanhado',
    accent: '#0284c7',
    bg: '#f0f9ff',
    points: [
      'Visitas realizadas obrigatoriamente em duplas (nunca sozinhos)',
      'Autorização formal escrita dos pais para menores de 18 anos',
      'Formação prévia sobre comunicação, limites e resolução de dúvidas',
      'Linha aberta de contacto permanente com animadores adultos'
    ]
  },
  {
    target: 'Para a Comunidade de Sermonde',
    icon: ShieldCheck,
    title: 'Transparência institucional total',
    accent: '#15803d',
    bg: '#f0fdf4',
    points: [
      'Enquadramento pastoral e ético pela Paróquia de Sermonde',
      'Fichas de contacto resumidas arquivadas sem dados clínicos',
      'Articulação responsável com os serviços locais de apoio',
      'Prestação de contas contínua no âmbito da Diocese do Porto'
    ]
  }
]

const safetyMeasures = [
  {
    num: '01',
    title: 'Consentimento Informado Escrito',
    desc: 'Antes do início das visitas, o sénior ou familiar responsável assina um termo simples de autorização e consentimento.'
  },
  {
    num: '02',
    title: 'Visitas Exclusivamente em Duplas',
    desc: 'Nenhum voluntário visita sozinho. A dupla assegura suporte mútuo, segurança acrescida e maior riqueza de conversa.'
  },
  {
    num: '03',
    title: 'Autorização Parental Obrigatória',
    desc: 'Jovens com menos de 18 anos só participam após entrega de termo de responsabilidade assinado pelos encarregados de educação.'
  },
  {
    num: '04',
    title: 'Proibição de Movimentação Financeira',
    desc: 'Os voluntários estão formalmente impedidos de aceitar gorjetas, manusear cartões bancários ou gerir dinheiro do idoso.'
  },
  {
    num: '05',
    title: 'Supervisão Semanal Paroquial',
    desc: 'A equipa coordenadora da Paróquia de Sermonde acompanha a evolução das duplas e mantém reuniões de suporte contínuo.'
  },
  {
    num: '06',
    title: 'Sigilo e Proteção de Dados (RGPD)',
    desc: 'Fotografias e registos só são recolhidos com autorização explícita para o arquivo paroquial e relatório de candidatura.'
  }
]
</script>

<template>
  <div class="bg-white min-h-screen">
    
    <!-- Hero no Formato de Carta de Salvaguardas & Protocolo Oficial -->
    <header class="py-16 md:py-20 bg-slate-50/70 border-b border-slate-200/80">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          <!-- Coluna Esquerda: Declaração Institucional -->
          <div class="lg:col-span-7 space-y-6">
            <div class="space-y-3">
              <div class="flex items-center gap-2 flex-wrap">
                <Badge variant="outline" class="font-mono text-2xs">PROT-2026-SERMONDE</Badge>
                <Badge variant="brand">Protocolo Paroquial de Salvaguarda</Badge>
              </div>
              
              <h1 class="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Confiança total para quem acolhe e para quem visita.
              </h1>
              
              <p class="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                Nenhuma visita acontece ao acaso. O <strong class="text-slate-900 font-semibold">EntreNós</strong> assenta num compromisso rigoroso de proteção, respeito pela intimidade e acompanhamento permanente de todas as famílias e voluntários.
              </p>
            </div>

            <div class="flex flex-wrap items-center gap-3 pt-2">
              <Button as="a" href="#triangulo" size="lg" class="bg-violet-900 hover:bg-violet-950 text-white font-semibold">
                <span>Ver Pilares de Segurança</span>
                <ArrowRight :size="16" />
              </Button>
              <Button as="a" href="/pedir-apoio" variant="outline" size="lg" class="text-slate-700 font-semibold">
                <span>Falar com a Paróquia</span>
              </Button>
            </div>
          </div>

          <!-- Coluna Direita: Certidão de Conformidade em Shadcn Card -->
          <div class="lg:col-span-5">
            <Card class="border-slate-300 shadow-sm bg-white">
              <CardHeader class="p-6 pb-4">
                <div class="flex items-center justify-between">
                  <CardTitle class="text-lg font-bold text-slate-900">
                    Garantias Institucionais
                  </CardTitle>
                  <Badge variant="success" class="text-2xs font-semibold">Protocolo Ativo</Badge>
                </div>
                <CardDescription class="text-xs text-slate-500 mt-1">
                  Salvaguardas formalmente auditadas para o projeto piloto.
                </CardDescription>
              </CardHeader>
              <Separator />
              <CardContent class="p-6 py-4 space-y-3">
                <div class="flex items-start gap-3">
                  <CheckCircle2 :size="17" class="text-emerald-600 shrink-0 mt-0.5" />
                  <p class="text-xs sm:text-sm text-slate-700">Consentimento informado assinado previamente</p>
                </div>
                <div class="flex items-start gap-3">
                  <CheckCircle2 :size="17" class="text-emerald-600 shrink-0 mt-0.5" />
                  <p class="text-xs sm:text-sm text-slate-700">Visitas obrigatoriamente efetuadas em duplas</p>
                </div>
                <div class="flex items-start gap-3">
                  <CheckCircle2 :size="17" class="text-emerald-600 shrink-0 mt-0.5" />
                  <p class="text-xs sm:text-sm text-slate-700">Autorização parental obrigatória para menores</p>
                </div>
                <div class="flex items-start gap-3">
                  <CheckCircle2 :size="17" class="text-emerald-600 shrink-0 mt-0.5" />
                  <p class="text-xs sm:text-sm text-slate-700">Proibição estrita de movimentações de dinheiro</p>
                </div>
                <div class="flex items-start gap-3">
                  <CheckCircle2 :size="17" class="text-emerald-600 shrink-0 mt-0.5" />
                  <p class="text-xs sm:text-sm text-slate-700">Supervisão contínua da Paróquia de Sermonde</p>
                </div>
              </CardContent>
            </Card>
          </div>

        </div>
      </div>
    </header>

    <!-- Secção O Triângulo da Salvaguarda (3 Cards Shadcn) -->
    <section id="triangulo" class="py-16 md:py-20 bg-white border-b border-slate-200/80">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div class="max-w-2xl">
          <Badge variant="outline" class="mb-2">O Triângulo da Salvaguarda</Badge>
          <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Proteção estruturada para todas as partes envolvidas
          </h2>
          <p class="text-sm sm:text-base text-slate-600 mt-2">
            Cada pilar responde a preocupações reais com medidas preventivas concretas e verificáveis.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card
            v-for="p in trianglePillars"
            :key="p.target"
            class="border-slate-200 hover:border-slate-300 transition-all hover:shadow-xs"
          >
            <CardHeader class="p-6 pb-4 space-y-3">
              <div class="flex items-center justify-between">
                <div class="p-2.5 rounded-lg" :style="{ backgroundColor: p.bg, color: p.accent }">
                  <component :is="p.icon" :size="20" />
                </div>
                <Badge variant="secondary" class="text-2xs font-semibold">{{ p.target }}</Badge>
              </div>
              <CardTitle class="text-lg font-bold text-slate-900">{{ p.title }}</CardTitle>
            </CardHeader>
            <Separator />
            <CardContent class="p-6 space-y-3">
              <div v-for="(pt, idx) in p.points" :key="idx" class="flex items-start gap-2.5 text-xs text-slate-700">
                <CheckCircle2 :size="15" class="text-slate-400 shrink-0 mt-0.5" />
                <span>{{ pt }}</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>

    <!-- Secção As 6 Medidas de Salvaguarda Ética (Grid Shadcn Cards) -->
    <section class="py-16 md:py-20 bg-slate-50/60">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div class="max-w-2xl">
          <Badge variant="brand" class="mb-2">Diretrizes Operacionais</Badge>
          <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            As 6 garantias éticas que cumprem o nosso código de conduta
          </h2>
          <p class="text-sm sm:text-base text-slate-600 mt-2">
            Medidas formalizadas no dossiê de candidatura à Diocese do Porto para assegurar a tranquilidade de todos.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card
            v-for="m in safetyMeasures"
            :key="m.num"
            class="border-slate-200 bg-white"
          >
            <CardHeader class="p-6 pb-2">
              <span class="font-mono text-xs font-bold text-violet-900 bg-violet-50 px-2 py-0.5 rounded w-max border border-violet-100 mb-2">
                REGRA {{ m.num }}
              </span>
              <CardTitle class="text-base font-bold text-slate-900">
                {{ m.title }}
              </CardTitle>
            </CardHeader>
            <CardContent class="p-6 pt-2">
              <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {{ m.desc }}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>

  </div>
</template>
