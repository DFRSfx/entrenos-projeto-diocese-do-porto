<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import {
  Search,
  Users,
  Compass,
  Heart,
  CheckCircle2,
  XCircle,
  Clock,
  ShieldCheck,
  FileText,
  AlertTriangle,
  ArrowRight,
  BookOpen,
  ChevronRight
} from 'lucide-vue-next'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'

const activeStep = ref(0)

const steps = [
  {
    num: '01',
    phase: 'Fase Inicial',
    title: 'Sinalização e Diagnóstico Paroquial',
    timing: 'Semana 1 a 2',
    badge: 'Acolhimento',
    summary:
      'Identificação respeitosa de idosos que vivem sós ou que expressaram vontade de ter companhia e apoio digital na freguesia.',
    details: [
      'Articulação direta com o pároco, vicentinos e cuidadores informais',
      'Contacto prévio por telefone ou visita do coordenador adulto',
      'Registo estrito de consentimento e recolha de necessidades e preferências',
      'Avaliação das condições de segurança e conforto do domicílio'
    ]
  },
  {
    num: '02',
    phase: 'Preparação',
    title: 'Formação & Emparelhamento das Duplas',
    timing: 'Semana 3',
    badge: 'Capacitação',
    summary:
      'Cada jovem voluntário recebe formação prévia orientada e é integrado numa dupla com perfil e interesses complementares.',
    details: [
      'Sessão prática sobre escuta ativa, empatia e limites relacionais',
      'Workshop de literacia digital simplificada (WhatsApp, videochamadas, fotografias)',
      'Regras estritas de segurança, sigilo e proteção de dados (RGPD)',
      'Emparelhamento dos voluntários com afinidades e proximidade geográfica'
    ]
  },
  {
    num: '03',
    phase: 'No Terreno',
    title: 'Visitas Regulares em Duplas (2h/semana)',
    timing: 'Semana 4 a 12',
    badge: 'Ação Contínua',
    summary:
      'Encontros semanais ao sábado com a presença constante da dupla de jovens, alternando entre conversa, apoio no telemóvel e lanches.',
    details: [
      'Visitas sempre efetuadas em duplas credenciadas (nunca em isolamento)',
      'Duração de 1h30 a 2 horas, respeitando sempre o ritmo do idoso',
      'Preenchimento de uma breve ficha de contacto após cada visita',
      'Apoio técnico no telemóvel ao ritmo e interesses de cada sénior'
    ]
  },
  {
    num: '04',
    phase: 'Avaliação',
    title: 'Supervisão e Momentos Comunitários',
    timing: 'Mensal',
    badge: 'Laços Fortes',
    summary:
      'Reuniões mensais de partilha com a coordenação paroquial e lanches intergeracionais de convívio no salão da igreja.',
    details: [
      'Espaço de escuta e suporte emocional para os jovens voluntários',
      'Avaliação mútua da satisfação do idoso e dos seus familiares',
      'Planeamento conjunto dos pequenos encontros comunitários',
      'Certificação contínua das horas de serviço voluntário'
    ]
  }
]

const whatWeDo = [
  {
    title: 'Conversa e Escuta Ativa',
    desc: 'Ouvir memórias de vida, partilhar histórias de Sermonde e oferecer uma presença amiga e tranquila.'
  },
  {
    title: 'Apoio Digital Sem Pressas',
    desc: 'Ensinar a fazer videochamadas com a família, rever fotos antigas e esclarecer dúvidas no telemóvel.'
  },
  {
    title: 'Pequenos Passeios e Leituras',
    desc: 'Caminhadas suaves pelo centro da freguesia e leitura conjunta de notícias ou livros com calma.'
  },
  {
    title: 'Momentos Comunitários',
    desc: 'Pequenos encontros festivos e lanches intergeracionais organizados no salão paroquial.'
  }
]

const whatWeDoNot = [
  {
    title: 'Cuidados Médicos ou Enfermagem',
    desc: 'Não administramos medicação nem executamos quaisquer atos de saúde clínica.'
  },
  {
    title: 'Gestão de Dinheiro ou Bancos',
    desc: 'Não lidamos com quantias em dinheiro, compras comerciais nem cartões multibanco.'
  },
  {
    title: 'Tarefas Domésticas Pesadas',
    desc: 'Não substituímos os serviços profissionais de apoio domiciliário ou limpezas.'
  },
  {
    title: 'Emergências e Socorro',
    desc: 'Em situações agudas ou imprevistas de saúde, acionamos imediatamente o 112 ou a GNR local.'
  }
]
</script>

<template>
  <div class="bg-white min-h-screen">
    
    <!-- Hero com Formato de Roteiro / Pipeline Metodológico -->
    <header class="py-14 md:py-18 bg-slate-50 border-b border-slate-200">
      <div class="content-wrap space-y-8">
        <div class="max-w-3xl space-y-3">
          <Badge variant="brand">Metodologia Paroquial · 4 Fases</Badge>
          <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Como funciona o projeto EntreNós.
          </h1>
          <p class="text-base sm:text-lg text-slate-600 leading-relaxed">
            Uma ponte simples, transparente e segura. Da identificação paroquial ao acompanhamento regular, cada etapa foi desenhada para o conforto dos seniores e o crescimento dos jovens.
          </p>
        </div>

        <!-- Indicador Rápido de 4 Fases em Cards Shadcn -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 pt-2">
          <div
            v-for="(st, idx) in steps"
            :key="st.num"
            class="p-4 rounded-xl border transition-all cursor-pointer select-none"
            :class="activeStep === idx ? 'bg-violet-900 text-white border-violet-900 shadow-md ring-2 ring-violet-900 ring-offset-2' : 'bg-white text-slate-800 border-slate-200 hover:border-violet-300 hover:bg-slate-50/50'"
            @click="activeStep = idx"
          >
            <div class="flex items-center justify-between text-xs font-mono font-bold mb-1.5" :class="activeStep === idx ? 'text-violet-200' : 'text-slate-400'">
              <span>FASE {{ st.num }}</span>
              <span class="text-2xs font-sans font-semibold px-2 py-0.5 rounded" :class="activeStep === idx ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'">{{ st.timing }}</span>
            </div>
            <h4 class="text-sm font-bold leading-snug line-clamp-2" :class="activeStep === idx ? 'text-white' : 'text-slate-900'">
              {{ st.title }}
            </h4>
          </div>
        </div>
      </div>
    </header>

    <!-- Secção de Destaque da Fase Ativa (Card Shadcn) -->
    <section class="py-14 md:py-18 bg-white border-b border-slate-200">
      <div class="content-wrap max-w-5xl">
        <Card class="border-slate-300 shadow-sm bg-white">
          <CardHeader class="p-6 sm:p-8 pb-4">
            <div class="flex items-center justify-between flex-wrap gap-2">
              <div class="flex items-center gap-2">
                <Badge variant="brand" class="font-mono text-xs">Fase {{ steps[activeStep].num }}</Badge>
                <Badge variant="secondary">{{ steps[activeStep].badge }}</Badge>
              </div>
              <span class="text-xs font-semibold text-slate-500 flex items-center gap-1.5">
                <Clock :size="14" />
                <span>{{ steps[activeStep].timing }}</span>
              </span>
            </div>

            <CardTitle class="text-2xl sm:text-3xl font-extrabold text-slate-900 pt-2">
              {{ steps[activeStep].title }}
            </CardTitle>
            <CardDescription class="text-base text-slate-600 mt-2">
              {{ steps[activeStep].summary }}
            </CardDescription>
          </CardHeader>

          <Separator />

          <CardContent class="p-6 sm:p-8 py-6 space-y-4">
            <h4 class="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Garantias e procedimentos desta etapa:
            </h4>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div
                v-for="(pt, pIdx) in steps[activeStep].details"
                :key="pIdx"
                class="flex items-start gap-3 p-3 rounded-lg bg-slate-50 border border-slate-100 text-sm text-slate-700"
              >
                <CheckCircle2 :size="18" class="text-violet-900 shrink-0 mt-0.5" />
                <span>{{ pt }}</span>
              </div>
            </div>
          </CardContent>

          <Separator />

          <CardFooter class="p-6 sm:p-8 pt-4 flex items-center justify-between">
            <Button
              type="button"
              variant="outline"
              size="sm"
              :disabled="activeStep === 0"
              @click="activeStep = Math.max(0, activeStep - 1)"
            >
              Fase Anterior
            </Button>

            <span class="text-xs font-semibold text-slate-400">
              Passo {{ activeStep + 1 }} de {{ steps.length }}
            </span>

            <Button
              type="button"
              variant="default"
              size="sm"
              class="bg-violet-900 hover:bg-violet-950 text-white font-semibold"
              :disabled="activeStep === steps.length - 1"
              @click="activeStep = Math.min(steps.length - 1, activeStep + 1)"
            >
              <span>Próxima Fase</span>
              <ChevronRight :size="14" />
            </Button>
          </CardFooter>
        </Card>
      </div>
    </section>

    <!-- Secção Limites de Atuação: O Que Fazemos vs O Que NÃO Fazemos (Shadcn Cards) -->
    <section class="py-16 md:py-20 bg-slate-50 border-b border-slate-200">
      <div class="content-wrap space-y-10">
        <div class="max-w-2xl">
          <Badge variant="outline" class="mb-2">Transparência Total</Badge>
          <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Limites claros de atuação para total serenidade
          </h2>
          <p class="text-sm sm:text-base text-slate-600 mt-2">
            Saber com exatidão o que está ao nosso alcance protege os seniores, orienta os jovens voluntários e descansa as famílias.
          </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <!-- Coluna O Que Fazemos -->
          <Card class="border-emerald-200/80 shadow-xs bg-white">
            <CardHeader class="p-6 pb-4 flex flex-row items-center gap-4">
              <div class="p-3 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-100">
                <Heart :size="22" />
              </div>
              <div>
                <CardTitle class="text-lg font-bold text-slate-900">O que fazemos com o coração</CardTitle>
                <CardDescription class="text-xs text-emerald-800">Apoio voluntário, escuta e convívio humano</CardDescription>
              </div>
            </CardHeader>
            <Separator />
            <CardContent class="p-6 space-y-4">
              <div v-for="item in whatWeDo" :key="item.title" class="flex items-start gap-3">
                <CheckCircle2 :size="18" class="text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h4 class="text-sm font-bold text-slate-900">{{ item.title }}</h4>
                  <p class="text-xs text-slate-600 mt-0.5">{{ item.desc }}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <!-- Coluna O Que NÃO Fazemos -->
          <Card class="border-slate-200 shadow-xs bg-white">
            <CardHeader class="p-6 pb-4 flex flex-row items-center gap-4">
              <div class="p-3 rounded-lg bg-slate-100 text-slate-700 border border-slate-200">
                <AlertTriangle :size="22" />
              </div>
              <div>
                <CardTitle class="text-lg font-bold text-slate-900">O que NÃO fazemos (e reencaminhamos)</CardTitle>
                <CardDescription class="text-xs text-slate-500">Competência de profissionais especializados</CardDescription>
              </div>
            </CardHeader>
            <Separator />
            <CardContent class="p-6 space-y-4">
              <div v-for="item in whatWeDoNot" :key="item.title" class="flex items-start gap-3">
                <XCircle :size="18" class="text-red-500 shrink-0 mt-0.5" />
                <div>
                  <h4 class="text-sm font-bold text-slate-900">{{ item.title }}</h4>
                  <p class="text-xs text-slate-600 mt-0.5">{{ item.desc }}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>

    <!-- Call to Action Final com Shadcn -->
    <section class="py-16 bg-white">
      <div class="content-wrap max-w-5xl">
        <div class="rounded-2xl bg-slate-900 border border-slate-800 text-white p-8 sm:p-12 shadow-xl">
          <div class="space-y-4 max-w-2xl">
            <Badge variant="brand" class="bg-violet-800 text-violet-100 border-violet-700">Dossiê Completo</Badge>
            <h3 class="text-2xl sm:text-3xl font-extrabold text-white">
              Quer consultar o documento oficial de candidatura?
            </h3>
            <p class="text-sm sm:text-base text-slate-300 leading-relaxed">
              Todos os procedimentos éticos, formulários de consentimento informado, matriz de riscos e métricas do piloto de Sermonde estão disponíveis no PDF oficial submetido à Diocese do Porto.
            </p>
            <div class="flex flex-wrap items-center gap-3 pt-2">
              <Button as="a" href="/Projeto_EntreNos_Grupo_Jovens_Sermonde.pdf" target="_blank" size="lg" class="bg-white hover:bg-slate-100 text-slate-950 font-bold">
                <FileText :size="16" />
                <span>Descarregar PDF Oficial</span>
              </Button>
              <Button as="a" href="/participar" variant="outline" size="lg" class="border-white/30 text-white hover:bg-white/10 font-semibold">
                <span>Inscrever-se como Voluntário</span>
                <ArrowRight :size="16" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>

  </div>
</template>
