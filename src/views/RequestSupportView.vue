<script setup lang="ts">
import { RouterLink } from 'vue-router'
import {
  PhoneCall,
  Church,
  Heart,
  CheckCircle2,
  Users,
  ArrowRight,
  ShieldCheck,
  MapPin,
  Calendar,
  AlertCircle,
  Clock,
  Sparkles
} from 'lucide-vue-next'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { SITE_INFO, REGISTRATION_CHANNELS } from '@/data/siteContent'
</script>

<template>
  <div class="bg-white min-h-screen">
    
    <!-- Hero Informativo: Balcão Comunitário e Participação -->
    <header class="py-14 md:py-20 bg-slate-50 border-b border-slate-200">
      <div class="content-wrap">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          <div class="lg:col-span-8 space-y-5">
            <div class="flex items-center gap-2 flex-wrap">
              <Badge variant="brand">Participação Gratuita</Badge>
              <Badge variant="outline">Centro Social de Sermonde</Badge>
              <Badge variant="secondary">Diocese do Porto</Badge>
            </div>
            
            <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Como participar nos workshops intergeracionais
            </h1>
            
            <p class="text-base sm:text-lg text-slate-600 leading-relaxed max-w-3xl">
              Todas as atividades do <strong class="text-slate-900 font-semibold">EntreNós</strong> são gratuitas e abertas a todas as idades, tendo as pessoas idosas de Sermonde como público-alvo principal. Consulta as modalidades de acesso e os canais de inscrição planeados para o projeto-piloto.
            </p>

            <div class="flex flex-wrap items-center gap-4 pt-2">
              <div class="flex items-center gap-2 text-xs sm:text-sm text-slate-600 font-medium">
                <MapPin :size="16" class="text-violet-900" />
                <span>Centro Social de Sermonde</span>
              </div>
              <span class="text-slate-300 hidden sm:inline">|</span>
              <div class="flex items-center gap-2 text-xs sm:text-sm text-slate-600 font-medium">
                <Calendar :size="16" class="text-violet-900" />
                <span>12 Workshops no Trimestre</span>
              </div>
              <span class="text-slate-300 hidden sm:inline">|</span>
              <div class="flex items-center gap-2 text-xs sm:text-sm text-slate-600 font-medium">
                <ShieldCheck :size="16" class="text-violet-900" />
                <span>Inscrições 100% Gratuitas</span>
              </div>
            </div>
          </div>

          <div class="lg:col-span-4">
            <Card class="border-violet-200 bg-violet-50/50 shadow-sm">
              <CardHeader class="p-6 pb-3 space-y-2">
                <Badge variant="brand">Acesso Simplificado</Badge>
                <CardTitle class="text-lg font-bold text-slate-900">
                  Sem Barreiras Tecnológicas
                </CardTitle>
                <CardDescription class="text-xs text-slate-600 leading-relaxed">
                  Para respeitar quem não utiliza internet, a inscrição pode ser feita presencialmente ou por indicação da família e vizinhos.
                </CardDescription>
              </CardHeader>
              <CardContent class="p-6 pt-0 text-xs text-slate-600 space-y-2">
                <div class="flex items-center gap-2 text-slate-700">
                  <CheckCircle2 :size="14" class="text-violet-900 shrink-0" />
                  <span>Espaço acessível com plataforma elevatória</span>
                </div>
                <div class="flex items-center gap-2 text-slate-700">
                  <CheckCircle2 :size="14" class="text-violet-900 shrink-0" />
                  <span>Apoio passo a passo sem pressas</span>
                </div>
                <div class="flex items-center gap-2 text-slate-700">
                  <CheckCircle2 :size="14" class="text-violet-900 shrink-0" />
                  <span>Dinâmicas com música e cultura local</span>
                </div>
              </CardContent>
            </Card>
          </div>

        </div>
      </div>
    </header>

    <main class="py-14 md:py-20">
      <div class="content-wrap space-y-16">

        <!-- 3 Canais de Inscrição Planeados (Secção 5 e 8 do PDF) -->
        <div class="space-y-8">
          <div class="max-w-3xl space-y-2">
            <Badge variant="brand">Canais Previstos</Badge>
            <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Como chegar até aos workshops
            </h2>
            <p class="text-slate-600 text-sm sm:text-base leading-relaxed">
              Três vias simples e humanas, desenhadas para garantir que nenhum sénior de Sermonde fica de fora por motivos de exclusão digital.
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card
              v-for="channel in REGISTRATION_CHANNELS"
              :key="channel.title"
              class="border-slate-200 hover:border-violet-300 transition-all flex flex-col justify-between"
            >
              <CardHeader class="p-6 pb-3 space-y-3">
                <div class="flex items-center justify-between">
                  <Badge variant="secondary" class="text-2xs font-mono font-bold">{{ channel.badge }}</Badge>
                  <span class="text-2xs font-mono text-slate-400 font-bold">Via Oficial</span>
                </div>
                <CardTitle class="text-lg font-bold text-slate-900 leading-snug">{{ channel.title }}</CardTitle>
              </CardHeader>
              <CardContent class="p-6 pt-0 space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
                <p>{{ channel.description }}</p>
                <div class="p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs font-medium text-slate-700">
                  {{ channel.note }}
                </div>
              </CardContent>
            </Card>
          </div>

          <!-- Alerta Institucional de Transparência -->
          <div class="p-5 sm:p-6 rounded-xl bg-amber-50/70 border border-amber-200/80 flex items-start gap-4">
            <AlertCircle :size="22" class="text-amber-700 shrink-0 mt-0.5" />
            <div class="space-y-1 text-sm text-amber-950">
              <strong class="font-bold block text-amber-900">
                Estado Atual dos Canais e Proteção de Dados
              </strong>
              <p class="leading-relaxed">
                Os contactos telefónicos, horários de atendimento específicos e o procedimento formal de registo estão em articulação entre o Grupo de Jovens, a Junta de Freguesia e a Paróquia. Não recolhemos dados pessoais através de formulários digitais nesta fase, garantindo total transparência e rigor com as normas do RGPD.
              </p>
            </div>
          </div>
        </div>

        <Separator />

        <!-- Enquadramento do Acompanhamento Individual Complementar (Secção 14 do PDF) — Anti-Slop Redesign -->
        <article class="rounded-2xl border border-violet-200/90 bg-gradient-to-br from-violet-50/60 via-white to-slate-50/70 p-6 sm:p-8 shadow-xs space-y-6">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-violet-100 pb-4">
            <div class="flex items-center gap-2.5 flex-wrap">
              <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-2xs font-extrabold bg-violet-100 text-violet-900 font-mono">
                <ShieldCheck :size="13" class="text-violet-700" />
                <span>Secção 14 da Candidatura</span>
              </span>
              <span class="text-xs font-semibold text-violet-800/80">Salvaguarda e Limites Operacionais</span>
            </div>
            <span class="text-2xs font-mono text-slate-600 font-semibold">Piloto de 3 Meses</span>
          </div>

          <div class="space-y-2">
            <h2 class="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              Acompanhamento Individual Complementar
            </h2>
            <p class="text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl">
              O coração e a prioridade absoluta do EntreNós assentam nos <strong>12 workshops intergeracionais no Centro Social de Sermonde</strong>. O acompanhamento individualizado a pessoas em situação de particular fragilidade é uma vertente meramente complementar e estritamente condicionada.
            </p>
          </div>

          <!-- 2 Blocos Editoriais de Clarificação: O Núcleo vs As Condições de Salvaguarda -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
            <!-- Bloco 1: O Núcleo do Projeto -->
            <div class="p-4 sm:p-5 rounded-xl bg-white border border-slate-200/80 shadow-2xs space-y-2">
              <div class="flex items-center gap-2 text-violet-900 font-bold text-sm">
                <div class="w-7 h-7 rounded-lg bg-violet-100 text-violet-900 flex items-center justify-center shrink-0">
                  <Church :size="15" />
                </div>
                <span>Foco Central: Sessões Coletivas</span>
              </div>
              <p class="text-xs text-slate-600 leading-relaxed">
                As atividades desenvolvem-se no espaço coletivo acessível do Centro Social, garantindo convivência comunitária segura, acompanhamento de dinamizadores qualificados e ambiente de entreajuda.
              </p>
            </div>

            <!-- Bloco 2: Condições de Salvaguarda para Acompanhamento Complementar -->
            <div class="p-4 sm:p-5 rounded-xl bg-white border border-slate-200/80 shadow-2xs space-y-2">
              <div class="flex items-center gap-2 text-amber-900 font-bold text-sm">
                <div class="w-7 h-7 rounded-lg bg-amber-100 text-amber-900 flex items-center justify-center shrink-0">
                  <AlertCircle :size="15" />
                </div>
                <span>Critérios Estritos de Salvaguarda</span>
              </div>
              <p class="text-xs text-slate-600 leading-relaxed">
                Qualquer eventual apoio complementar dependerá sempre de avaliação de segurança, autorização formal da família/tutor e procedimentos prévios — <strong>não constituindo serviço clínico ou de apoio domiciliário comercial</strong>.
              </p>
            </div>
          </div>
        </article>

      </div>
    </main>

  </div>
</template>
