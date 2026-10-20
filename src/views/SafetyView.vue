<script setup lang="ts">
import { RouterLink } from 'vue-router'
import {
  ShieldCheck,
  Lock,
  Users,
  FileCheck,
  CheckCircle2,
  AlertTriangle,
  FileText,
  PhoneCall,
  ArrowRight,
  Smartphone,
  Building,
  HeartHandshake
} from 'lucide-vue-next'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { OFFICIAL_SAFETY_RULES, SITE_INFO } from '@/data/siteContent'

const safetyRules = OFFICIAL_SAFETY_RULES
</script>

<template>
  <div class="bg-white min-h-screen">
    
    <!-- Hero com Formato de Carta de Salvaguardas Oficial -->
    <header class="py-14 md:py-20 bg-slate-50 border-b border-slate-200">
      <div class="content-wrap">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          <!-- Coluna Esquerda: Declaração Institucional -->
          <div class="lg:col-span-7 space-y-5">
            <div class="space-y-3">
              <div class="flex items-center gap-2 flex-wrap">
                <Badge variant="brand">Salvaguardas & Segurança</Badge>
                <Badge variant="outline">Secções 4, 6, 9, 12, 13 e 14</Badge>
              </div>
              
              <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Segurança, salvaguarda de menores e proteção de dados
              </h1>
              
              <p class="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                O <strong class="text-slate-900 font-semibold">EntreNós</strong> assenta num compromisso transparente de respeito pela privacidade, proteção dos participantes, limites rígidos de intervenção e preparação rigorosa do espaço comunitário.
              </p>
            </div>

            <div class="flex flex-wrap items-center gap-3 pt-2">
              <a href="#regras">
                <Button size="lg" class="bg-violet-900 hover:bg-violet-950 text-white font-semibold inline-flex items-center gap-2">
                  <span>Ver Princípios Oficiais de Segurança</span>
                  <ArrowRight :size="16" />
                </Button>
              </a>
              <RouterLink to="/como-funciona">
                <Button variant="outline" size="lg" class="text-slate-700 font-semibold">
                  <span>Metodologia dos Workshops</span>
                </Button>
              </RouterLink>
            </div>
          </div>

          <!-- Coluna Direita: Síntese de Salvaguardas em Shadcn Card -->
          <div class="lg:col-span-5">
            <Card class="border-slate-300 shadow-sm bg-white">
              <CardHeader class="p-6 pb-4">
                <div class="flex items-center justify-between">
                  <CardTitle class="text-lg font-bold text-slate-900">
                    Pilares de Salvaguarda
                  </CardTitle>
                  <Badge variant="secondary">Documento Oficial</Badge>
                </div>
                <CardDescription class="text-xs text-slate-500 mt-1">
                  Princípios fundamentais acordados para a candidatura
                </CardDescription>
              </CardHeader>
              <Separator />
              <CardContent class="p-6 py-4 space-y-3.5 text-xs text-slate-700">
                <div class="flex items-start gap-2.5">
                  <Building :size="16" class="text-violet-900 shrink-0 mt-0.5" />
                  <span><strong>Espaço Acessível:</strong> Centro Social de Sermonde com cerca de 80 lugares e plataforma elevatória.</span>
                </div>
                <div class="flex items-start gap-2.5">
                  <Users :size="16" class="text-violet-900 shrink-0 mt-0.5" />
                  <span><strong>Proteção de Menores:</strong> Autorização parental por escrito e acompanhamento de adultos responsáveis.</span>
                </div>
                <div class="flex items-start gap-2.5">
                  <Smartphone :size="16" class="text-violet-900 shrink-0 mt-0.5" />
                  <span><strong>Segurança Digital:</strong> Participante usa o seu telemóvel; proibição estrita de pedir PINs ou gerir homebanking.</span>
                </div>
                <div class="flex items-start gap-2.5">
                  <Lock :size="16" class="text-violet-900 shrink-0 mt-0.5" />
                  <span><strong>Proteção de Dados (RGPD):</strong> Responsável formal por identificar antes da abertura de inscrições.</span>
                </div>
              </CardContent>
            </Card>
          </div>

        </div>
      </div>
    </header>

    <!-- Secção das Regras Estruturadas -->
    <main id="regras" class="py-14 md:py-20">
      <div class="content-wrap space-y-12">

        <div>
          <Badge variant="brand">Diretrizes Oficiais</Badge>
          <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-2">
            Princípios Oficiais de Segurança e Conduta
          </h2>
          <p class="text-slate-600 text-sm sm:text-base mt-1 max-w-3xl">
            Orientações retiradas diretamente da proposta submetida ao concurso «Atreve-te a Sonhar!», garantindo clareza e transparência com a comunidade.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card
            v-for="rule in safetyRules"
            :key="rule.id"
            class="border-slate-200 hover:border-violet-300 transition-all flex flex-col justify-between"
          >
            <CardHeader class="p-6 pb-3 space-y-2">
              <div class="flex items-center justify-between">
                <span class="w-8 h-8 rounded-full bg-violet-100 text-violet-900 font-mono font-bold text-xs flex items-center justify-center">
                  0{{ rule.id }}
                </span>
                <Badge variant="outline" class="text-2xs font-mono uppercase">{{ rule.category || 'SALVAGUARDA' }}</Badge>
              </div>
              <CardTitle class="text-base font-bold text-slate-900 leading-snug pt-1">
                {{ rule.title }}
              </CardTitle>
            </CardHeader>
            <CardContent class="p-6 pt-0 text-xs sm:text-sm text-slate-600 leading-relaxed">
              {{ rule.description }}
            </CardContent>
          </Card>
        </div>

        <Separator />

        <!-- Enquadramento dos Seguros e Responsabilidade Jurídica (Secção 6 e 13) -->
        <div class="p-6 sm:p-8 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
          <div class="flex items-start gap-3.5">
            <AlertTriangle :size="22" class="text-violet-900 shrink-0 mt-0.5" />
            <div class="space-y-2">
              <h3 class="text-lg font-bold text-slate-900">
                Enquadramento Jurídico, Seguros e Responsabilidade
              </h3>
              <p class="text-sm text-slate-700 leading-relaxed">
                O Grupo de Jovens de Sermonde é um grupo comunitário informal sem personalidade jurídica autónoma. O enquadramento formal da organização, a contratação de apólice de seguro de acidentes para voluntários e participantes, e a definição do responsável pelo tratamento de dados pessoais (RGPD) são elementos a concluir antes do início prático das atividades.
              </p>
              <p class="text-sm text-slate-700 leading-relaxed">
                Não se presume cobertura automática por seguros do edifício, da Junta de Freguesia ou da paróquia, nem se atribuem responsabilidades jurídicas automáticas a párocos, dirigentes ou membros individuais sem acordo prévio formal.
              </p>
            </div>
          </div>
        </div>

      </div>
    </main>

  </div>
</template>
