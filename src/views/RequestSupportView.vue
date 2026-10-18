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

            <div class="flex items-center gap-3 pt-2 flex-wrap">
              <RouterLink to="/como-funciona">
                <Button size="lg" class="bg-violet-900 hover:bg-violet-950 text-white font-bold gap-2">
                  <span>Conhecer os 12 Workshops</span>
                  <ArrowRight :size="16" />
                </Button>
              </RouterLink>
              <RouterLink to="/seguranca">
                <Button variant="outline" size="lg" class="font-semibold text-slate-700">
                  <span>Salvaguarda & Segurança</span>
                </Button>
              </RouterLink>
            </div>
          </div>

          <div class="lg:col-span-4">
            <Card class="border-violet-200 bg-violet-50/50 shadow-xs">
              <CardHeader class="p-5 pb-3">
                <div class="flex items-center gap-2 text-violet-900 font-bold text-sm">
                  <MapPin :size="18" />
                  <span>Espaço das Atividades</span>
                </div>
                <CardTitle class="text-lg font-bold text-slate-900 pt-1">
                  Centro Social de Sermonde
                </CardTitle>
                <CardDescription class="text-xs text-slate-600">
                  Rua da Igreja, Sermonde · Vila Nova de Gaia
                </CardDescription>
              </CardHeader>
              <CardContent class="p-5 pt-0 space-y-2 text-xs text-slate-600">
                <p>• Espaço cedido pela Junta de Freguesia de Sermonde</p>
                <p>• Capacidade aproximada para 80 pessoas</p>
                <p>• Equipado com plataforma elevatória para acessibilidade total</p>
              </CardContent>
            </Card>
          </div>

        </div>
      </div>
    </header>

    <!-- Secção Principal: Princípios de Participação & 4 Canais Previstos -->
    <main class="py-14 md:py-20">
      <div class="content-wrap space-y-12">

        <!-- Bloco de Princípios de Acesso -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card class="border-slate-200">
            <CardContent class="p-6 space-y-2">
              <div class="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-800 flex items-center justify-center font-bold">
                <CheckCircle2 :size="22" />
              </div>
              <h3 class="text-base font-bold text-slate-900">Entrada Totalmente Gratuita</h3>
              <p class="text-sm text-slate-600 leading-relaxed">
                Nenhum participante paga para participar nos workshops ou receber apoio nas sessões digitais de telemóvel.
              </p>
            </CardContent>
          </Card>

          <Card class="border-slate-200">
            <CardContent class="p-6 space-y-2">
              <div class="w-10 h-10 rounded-lg bg-violet-50 text-violet-900 flex items-center justify-center font-bold">
                <Calendar :size="22" />
              </div>
              <h3 class="text-base font-bold text-slate-900">Inscrição Prévia Preferencial</h3>
              <p class="text-sm text-slate-600 leading-relaxed">
                A inscrição antes de cada sessão é preferencial para organizar os materiais e assegurar a lotação confortável da sala.
              </p>
            </CardContent>
          </Card>

          <Card class="border-slate-200">
            <CardContent class="p-6 space-y-2">
              <div class="w-10 h-10 rounded-lg bg-sky-50 text-sky-800 flex items-center justify-center font-bold">
                <Users :size="22" />
              </div>
              <h3 class="text-base font-bold text-slate-900">Acesso Livre no Próprio Dia</h3>
              <p class="text-sm text-slate-600 leading-relaxed">
                A comparência no próprio dia da sessão é permitida mediante existência de lugares livres e registo à entrada.
              </p>
            </CardContent>
          </Card>
        </div>

        <Separator />

        <!-- Os 4 Canais de Inscrição Oficiais Previstos (Secção 7 do PDF) -->
        <div class="space-y-6">
          <div>
            <Badge variant="brand">Secção 7 da Proposta</Badge>
            <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-2">
              Canais Oficiais de Inscrição e Sinalização Previstos
            </h2>
            <p class="text-slate-600 text-sm sm:text-base mt-1 max-w-3xl">
              De acordo com o plano oficial do projeto, serão disponibilizados quatro pontos de contacto de proximidade na freguesia para facilitar a inscrição dos seniores e famílias.
            </p>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Card
              v-for="channel in REGISTRATION_CHANNELS"
              :key="channel.id"
              class="border-slate-200 hover:border-violet-300 transition-all"
            >
              <CardHeader class="p-5 pb-3">
                <div class="flex items-center justify-between gap-2">
                  <CardTitle class="text-base font-bold text-slate-900">
                    {{ channel.title }}
                  </CardTitle>
                </div>
                <CardDescription class="text-xs text-slate-600 pt-1">
                  {{ channel.description }}
                </CardDescription>
              </CardHeader>
              <CardFooter class="p-5 pt-0">
                <div class="flex items-center gap-1.5 text-xs font-mono font-medium text-violet-900 bg-violet-50 px-2.5 py-1 rounded-md">
                  <Clock :size="13" />
                  <span>{{ channel.status }}</span>
                </div>
              </CardFooter>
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

        <!-- Enquadramento do Acompanhamento Individual Complementar (Secção 14 do PDF) -->
        <Card class="border-slate-200 bg-slate-50/60">
          <CardHeader class="p-6 pb-3">
            <div class="flex items-center gap-2">
              <Badge variant="secondary">Secção 14 do Documento</Badge>
              <span class="text-xs font-mono text-slate-500 font-semibold">Âmbito Complementar</span>
            </div>
            <CardTitle class="text-xl font-bold text-slate-900 pt-1">
              Acompanhamento Individual Complementar
            </CardTitle>
          </CardHeader>
          <CardContent class="p-6 pt-0 space-y-3 text-sm text-slate-700 leading-relaxed">
            <p>
              O núcleo do piloto do EntreNós assenta nos <strong>12 workshops intergeracionais no Centro Social de Sermonde</strong>. Qualquer acompanhamento individual posterior a pessoas em situação de maior vulnerabilidade tem caráter meramente complementar.
            </p>
            <p>
              Esse acompanhamento dependerá sempre de condições próprias, avaliação de segurança, autorização formal e procedimentos específicos definidos antes do arranque, não se apresentando nesta fase como um serviço de assistência domiciliar ou clínico operacional.
            </p>
          </CardContent>
        </Card>

      </div>
    </main>

  </div>
</template>
