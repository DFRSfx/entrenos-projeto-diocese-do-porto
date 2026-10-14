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

// Baseado estritamente na Secção 6 do PDF Oficial ("Segurança e acompanhamento")
const officialSafetyRules = [
  {
    num: '01',
    title: 'Visitas Acompanhadas para Menores',
    desc: 'Os menores de 18 anos não realizarão visitas individuais, participando em atividades em grupo, em dupla ou com a presença de um adulto responsável.'
  },
  {
    num: '02',
    title: 'Autorização dos Encarregados de Educação',
    desc: 'Será solicitada autorização formal dos encarregados de educação para a participação de voluntários menores de idade.'
  },
  {
    num: '03',
    title: 'Integração Institucional dos Idosos',
    desc: 'Cada pessoa idosa será integrada através da instituição parceira ou do adulto de referência responsável pelo projeto.'
  },
  {
    num: '04',
    title: 'Validação e Acompanhamento de Contactos',
    desc: 'Os primeiros contactos serão validados e, sempre que possível, acompanhados pela instituição parceira local.'
  },
  {
    num: '05',
    title: 'Orientação e Formação Prévia',
    desc: 'Os voluntários receberão orientação sobre confidencialidade, limites da intervenção, comunicação e identificação de situações de risco.'
  },
  {
    num: '06',
    title: 'Limites Rígidos de Intervenção',
    desc: 'Não será permitido aos voluntários emprestar dinheiro, gerir contas bancárias ou administrar medicação.'
  },
  {
    num: '07',
    title: 'Proteção e Limitação de Dados',
    desc: 'Os dados pessoais serão recolhidos apenas quando estritamente necessários, com acesso limitado aos responsáveis e tratamento legal.'
  },
  {
    num: '08',
    title: 'Idoneidade dos Adultos Envolvidos',
    desc: 'Quando aplicável às funções desempenhadas, serão cumpridos os requisitos legais relativos à idoneidade dos adultos envolvidos.'
  }
]
</script>

<template>
  <div class="bg-white min-h-screen">
    
    <!-- Hero com Formato de Carta de Salvaguardas Oficial -->
    <header class="py-14 md:py-20 bg-slate-50 border-b border-slate-200">
      <div class="content-wrap">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          <!-- Coluna Esquerda: Declaração Institucional -->
          <div class="lg:col-span-7 space-y-6">
            <div class="space-y-3">
              <div class="flex items-center gap-2 flex-wrap">
                <Badge variant="brand">Secção 6 do PDF Oficial</Badge>
                <Badge variant="outline">Segurança e Acompanhamento</Badge>
              </div>
              
              <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Confiança total para quem acolhe e para quem visita.
              </h1>
              
              <p class="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                O <strong class="text-slate-900 font-semibold">EntreNós</strong> assenta num compromisso rigoroso de segurança, supervisão contínua e limites claros de intervenção, salvaguardando integralmente as pessoas idosas, as suas famílias e os jovens voluntários.
              </p>
            </div>

            <div class="flex flex-wrap items-center gap-3 pt-2">
              <Button as="a" href="#regras" size="lg" class="bg-violet-900 hover:bg-violet-950 text-white font-semibold inline-flex items-center gap-2">
                <span class="text-white">Consultar as 8 Regras Oficiais</span>
                <ArrowRight :size="16" class="text-white" />
              </Button>
              <Button as="a" href="/pedir-apoio" variant="outline" size="lg" class="text-slate-700 font-semibold">
                <span>Falar com a Paróquia</span>
              </Button>
            </div>
          </div>

          <!-- Coluna Direita: Síntese de Salvaguardas em Shadcn Card -->
          <div class="lg:col-span-5">
            <Card class="border-slate-300 shadow-sm bg-white">
              <CardHeader class="p-6 pb-4">
                <div class="flex items-center justify-between">
                  <CardTitle class="text-lg font-bold text-slate-900">
                    Salvaguardas do Projeto
                  </CardTitle>
                  <Badge variant="success" class="text-2xs font-semibold">Conforme PDF Oficial</Badge>
                </div>
                <CardDescription class="text-xs text-slate-500 mt-1">
                  Princípios essenciais de atuação definidos na candidatura.
                </CardDescription>
              </CardHeader>
              <Separator />
              <CardContent class="p-6 py-4 space-y-3">
                <div class="flex items-start gap-3">
                  <CheckCircle2 :size="16" class="text-emerald-600 shrink-0 mt-0.5" />
                  <p class="text-xs text-slate-700"><strong>Menores protegidos:</strong> Nunca realizam visitas individuais.</p>
                </div>
                <div class="flex items-start gap-3">
                  <CheckCircle2 :size="16" class="text-emerald-600 shrink-0 mt-0.5" />
                  <p class="text-xs text-slate-700"><strong>Autorização parental:</strong> Obrigatória para todos os voluntários menores.</p>
                </div>
                <div class="flex items-start gap-3">
                  <CheckCircle2 :size="16" class="text-emerald-600 shrink-0 mt-0.5" />
                  <p class="text-xs text-slate-700"><strong>Validação de contactos:</strong> Primeiras visitas acompanhadas pela entidade parceira.</p>
                </div>
                <div class="flex items-start gap-3">
                  <CheckCircle2 :size="16" class="text-emerald-600 shrink-0 mt-0.5" />
                  <p class="text-xs text-slate-700"><strong>Sem dinheiro nem medicação:</strong> Interdita a gestão financeira e cuidados médicos.</p>
                </div>
              </CardContent>
            </Card>
          </div>

        </div>
      </div>
    </header>

    <!-- Secção das 8 Regras Oficiais do PDF (Shadcn Cards) -->
    <section id="regras" class="py-16 md:py-24 bg-white">
      <div class="content-wrap space-y-10">
        <div class="max-w-3xl">
          <Badge variant="outline" class="mb-2">Secção 6 do Documento de Candidatura</Badge>
          <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            As 8 Regras Oficiais de Segurança e Acompanhamento
          </h2>
          <p class="text-sm sm:text-base text-slate-600 mt-2">
            Transcrição direta das normas de salvaguarda constantes na proposta oficial de projeto do Grupo de Jovens de Sermonde.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Card
            v-for="rule in officialSafetyRules"
            :key="rule.num"
            class="border-slate-200 hover:border-violet-300 transition-all hover:shadow-xs"
          >
            <CardHeader class="p-5 pb-2">
              <div class="flex items-center justify-between">
                <Badge variant="brand" class="font-mono text-2xs">{{ rule.num }}</Badge>
                <ShieldCheck :size="16" class="text-violet-900" />
              </div>
              <CardTitle class="text-base font-bold text-slate-900 mt-2">
                {{ rule.title }}
              </CardTitle>
            </CardHeader>
            <CardContent class="p-5 pt-1">
              <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {{ rule.desc }}
              </p>
            </CardContent>
          </Card>
        </div>

        <!-- Banner com a citação da proposta -->
        <div class="p-6 rounded-xl bg-slate-50 border border-slate-200 text-center max-w-2xl mx-auto space-y-2">
          <p class="text-sm font-semibold text-slate-800 italic">
            «O centro do projeto será o contacto humano: conversar, acompanhar, ensinar, ouvir e criar relações de confiança.»
          </p>
          <p class="text-xs text-slate-500">
            — Secção 1 (Enquadramento) do PDF Oficial EntreNós
          </p>
        </div>
      </div>
    </section>

  </div>
</template>
