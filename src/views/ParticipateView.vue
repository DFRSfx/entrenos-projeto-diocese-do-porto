<script setup lang="ts">
import { RouterLink } from 'vue-router'
import {
  Users,
  Smartphone,
  Heart,
  CheckCircle2,
  ShieldCheck,
  ArrowRight,
  Clock,
  CalendarCheck,
  AlertCircle,
  Sparkles,
  BookOpen
} from 'lucide-vue-next'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { PILOT_METRICS } from '@/data/siteContent'

// Papel dos Jovens nos Workshops (Secções 1, 8 e 9 do PDF Oficial)
const youthRoles = [
  {
    icon: Sparkles,
    title: 'Acolhimento Comunitário no Centro Social',
    badge: 'Acolhimento & Logística',
    desc: 'Receber os seniores e vizinhos, apoiar no acesso à sala com a plataforma elevatória, distribuir fichas e criar um ambiente acolhedor e caloroso.'
  },
  {
    icon: Smartphone,
    title: 'Apoio Paciente nas Oficinas de Telemóvel',
    badge: 'Inclusão Digital',
    desc: 'Sempre que possível 1 jovem por idoso: ajudar a guardar contactos, fazer videochamadas e regular o tamanho da letra no telemóvel do próprio participante.'
  },
  {
    icon: Users,
    title: 'Cooperação com as Entidades Dinamizadoras',
    badge: 'Intergeracionalidade',
    desc: 'Participar ativamente nas sessões de música, dança tradicional e partilha de vivências dinamizadas pelos parceiros locais de Sermonde.'
  }
]

// Requisitos e Salvaguardas dos Jovens (Secções 6 e 13 do PDF Oficial)
const requirements = [
  'Jovens da comunidade e do Grupo de Jovens de Sermonde com vontade de colaborar de forma voluntária',
  'Menores de 18 anos participam sob supervisão de adultos de referência e mediante autorização prévia por escrito',
  'Menores não realizam visitas individuais domiciliárias nem assumem responsabilidades de guarda ou tutela',
  'No apoio digital, é expressamente proibido pedir palavras-passe, códigos PIN ou realizar transações bancárias',
  'Os voluntários não gerem dinheiro físico nem administram medicamentos ou cuidados clínicos'
]
</script>

<template>
  <div class="bg-white min-h-screen">
    
    <!-- Hero Editorial: A Força do Voluntariado Jovem -->
    <header class="py-14 md:py-20 bg-slate-50 border-b border-slate-200">
      <div class="content-wrap">
        <div class="max-w-3xl space-y-5">
          <div class="flex items-center gap-2 flex-wrap">
            <Badge variant="brand">Juventude em Ação</Badge>
            <Badge variant="outline">Grupo de Jovens de Sermonde</Badge>
            <Badge variant="secondary">Concurso «Atreve-te a Sonhar!»</Badge>
          </div>
          
          <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            O papel dos jovens na dinâmica dos workshops
          </h1>
          
          <p class="text-base sm:text-lg text-slate-600 leading-relaxed">
            No projeto <strong class="text-slate-900 font-semibold">EntreNós</strong>, os jovens não são meros espetadores: são os anfitriões do Centro Social de Sermonde, os facilitadores do apoio prático ao telemóvel e os construtores de pontes vivas de amizade com as gerações mais experientes.
          </p>

          <div class="flex items-center gap-3 pt-2 flex-wrap">
            <RouterLink to="/como-funciona">
              <Button size="lg" class="bg-violet-900 hover:bg-violet-950 text-white font-bold gap-2">
                <BookOpen :size="16" />
                <span>Ver Metodologia dos 12 Workshops</span>
              </Button>
            </RouterLink>
            <RouterLink to="/seguranca">
              <Button variant="outline" size="lg" class="font-semibold text-slate-700 gap-2">
                <ShieldCheck :size="16" />
                <span>Protocolo de Segurança e Menores</span>
              </Button>
            </RouterLink>
          </div>
        </div>
      </div>
    </header>

    <!-- Secção Principal: Onde os Jovens Atuam -->
    <main class="py-14 md:py-20">
      <div class="content-wrap space-y-14">

        <!-- Pilares de Ação Jovem -->
        <div class="space-y-6">
          <div class="max-w-2xl">
            <Badge variant="brand">Funções no Terreno</Badge>
            <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-2">
              Como os voluntários colaboram em cada sessão
            </h2>
            <p class="text-slate-600 text-sm sm:text-base mt-1">
              Tarefas práticas, organizadas e enquadradas pela equipa coordenadora no Centro Social.
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card
              v-for="role in youthRoles"
              :key="role.title"
              class="border-slate-200 hover:border-violet-300 transition-all flex flex-col justify-between"
            >
              <CardHeader class="p-6 pb-4 space-y-3">
                <div class="w-11 h-11 rounded-lg bg-violet-50 text-violet-900 flex items-center justify-center border border-violet-100">
                  <component :is="role.icon" :size="22" />
                </div>
                <div>
                  <Badge variant="secondary" class="text-2xs font-mono font-bold mb-2">{{ role.badge }}</Badge>
                  <CardTitle class="text-base font-bold text-slate-900 leading-snug">{{ role.title }}</CardTitle>
                </div>
              </CardHeader>
              <CardContent class="p-6 pt-0 text-sm text-slate-600 leading-relaxed">
                {{ role.desc }}
              </CardContent>
            </Card>
          </div>
        </div>

        <Separator />

        <!-- Grelha Dupla: Requisitos Éticos & Metas do Piloto -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          <!-- Requisitos e Salvaguardas -->
          <div class="lg:col-span-7 space-y-4">
            <div class="space-y-1">
              <Badge variant="outline">Secções 6 e 13 da Candidatura</Badge>
              <h3 class="text-xl sm:text-2xl font-extrabold text-slate-900">
                Salvaguardas e Requisitos de Envolvimento
              </h3>
              <p class="text-sm text-slate-600">
                Critérios claros para garantir uma experiência segura, responsável e formativa para todos.
              </p>
            </div>

            <ul class="space-y-3 pt-2">
              <li
                v-for="(req, idx) in requirements"
                :key="idx"
                class="flex items-start gap-3 p-3.5 rounded-lg bg-slate-50 border border-slate-200/80 text-sm text-slate-700"
              >
                <CheckCircle2 :size="18" class="text-violet-900 shrink-0 mt-0.5" />
                <span class="leading-relaxed">{{ req }}</span>
              </li>
            </ul>
          </div>

          <!-- Metas Propostas do Piloto -->
          <div class="lg:col-span-5">
            <Card class="border-slate-300 shadow-sm bg-slate-50/50">
              <CardHeader class="p-6 pb-3 space-y-2">
                <Badge variant="brand">Metas Oficiais do Piloto</Badge>
                <CardTitle class="text-lg font-bold text-slate-900">
                  Planeamento para 3 Meses
                </CardTitle>
                <CardDescription class="text-xs text-slate-600">
                  Indicadores de referência da Secção 10 da proposta submetida à Diocese.
                </CardDescription>
              </CardHeader>

              <Separator />

              <CardContent class="p-6 py-4 space-y-3 text-xs text-slate-700">
                <div class="flex items-center justify-between py-1 border-b border-slate-200">
                  <span class="font-medium">Workshops planeados</span>
                  <span class="font-bold font-mono text-violet-900">12 sessões no total</span>
                </div>
                <div class="flex items-center justify-between py-1 border-b border-slate-200">
                  <span class="font-medium">Presenças acumuladas (mínimo)</span>
                  <span class="font-bold font-mono text-violet-900">120 presenças</span>
                </div>
                <div class="flex items-center justify-between py-1 border-b border-slate-200">
                  <span class="font-medium">Participantes únicos envolvidos</span>
                  <span class="font-bold font-mono text-violet-900">≥ 20 pessoas (≥ 10 idosos)</span>
                </div>
                <div class="flex items-center justify-between py-1 border-b border-slate-200">
                  <span class="font-medium">Oficinas de telemóvel dedicadas</span>
                  <span class="font-bold font-mono text-violet-900">3 oficinas (1/mês)</span>
                </div>
                <div class="flex items-center justify-between py-1">
                  <span class="font-medium">Continuidade de participantes</span>
                  <span class="font-bold font-mono text-violet-900">≥ 5 idosos em 3+ sessões</span>
                </div>
              </CardContent>
            </Card>
          </div>

        </div>

        <Separator />

        <!-- Caixa de Enquadramento Formal e Próximos Passos -->
        <div class="p-6 sm:p-8 rounded-2xl bg-violet-50/70 border border-violet-200/80 space-y-4">
          <div class="flex items-start gap-3.5">
            <div class="w-10 h-10 rounded-full bg-violet-900 text-white flex items-center justify-center shrink-0 mt-0.5">
              <ShieldCheck :size="20" />
            </div>
            <div class="space-y-2">
              <h3 class="text-lg font-bold text-slate-900">
                Enquadramento Formal e Abertura de Inscrições
              </h3>
              <p class="text-sm text-slate-700 leading-relaxed">
                O Grupo de Jovens de Sermonde é o autor e coordenador do projeto. Antes da abertura formal de inscrições e do início das atividades com voluntários, será validado o enquadramento formal da organização, a contratação de seguros adequados e a identificação do responsável pelo tratamento de dados pessoais (RGPD).
              </p>
              <p class="text-sm text-slate-700 leading-relaxed">
                Se pertences à comunidade de Sermonde e queres acompanhar este caminho comunitário, consulta as páginas de metodologia e segurança ou fala connosco no âmbito das atividades habituais do grupo.
              </p>
              <div class="pt-2 flex items-center gap-3 flex-wrap">
                <RouterLink to="/sobre">
                  <Button variant="outline" size="sm" class="bg-white font-semibold text-violet-950 border-violet-300">
                    <span>Conhecer o Grupo e a Proposta</span>
                    <ArrowRight :size="14" class="ml-1" />
                  </Button>
                </RouterLink>
                <RouterLink to="/pedir-apoio">
                  <Button variant="ghost" size="sm" class="text-violet-900 font-semibold">
                    <span>Informações de Participação</span>
                  </Button>
                </RouterLink>
              </div>
            </div>
          </div>
        </div>

      </div>
    </main>

  </div>
</template>
