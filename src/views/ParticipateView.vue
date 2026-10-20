<script setup lang="ts">
import { ref, watch, onMounted } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import {
  Users,
  Smartphone,
  Heart,
  CheckCircle2,
  ShieldCheck,
  ArrowRight,
  HeartHandshake,
  Target,
  MapPin,
  Church
} from 'lucide-vue-next'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { SITE_INFO } from '@/data/siteContent'

const route = useRoute()
const activeTab = ref<'jovem' | 'senior'>('jovem')

const setTabFromQuery = () => {
  if (route.query.modo === 'apoio' || route.query.modo === 'senior' || route.query.aba === 'apoio') {
    activeTab.value = 'senior'
  } else if (route.query.modo === 'jovem') {
    activeTab.value = 'jovem'
  }
}

onMounted(setTabFromQuery)
watch(() => route.query, setTabFromQuery)

// Papel dos Jovens nos Workshops (Secções 1, 8 e 9 do PDF Oficial)
const youthRoles = [
  {
    icon: HeartHandshake,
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

// Requisitos de Participação e Salvaguarda (Secções 6 e 13 do PDF Oficial)
const requirements = [
  'Disponibilidade para participar nas sessões mensais aos fins de semana ou horários combinados no Centro Social de Sermonde.',
  'Postura de escuta ativa, respeito intergeracional e sensibilidade para o ritmo próprio das pessoas seniores.',
  'Compromisso estrito com as regras de salvaguarda (não manusear dinheiro, códigos bancários nem realizar intervenções ao domicílio).',
  'Participação na sessão de acolhimento e enquadramento inicial promovida pelo Grupo de Jovens de Sermonde.'
]

// Canais de Inscrição para Seniores e Famílias
const seniorRegistrationSteps = [
  {
    title: 'No Centro Social de Sermonde',
    channel: 'Presencial / Direto',
    desc: 'Pode manifestar interesse junto da equipa do Centro Social, nos dias de acolhimento ou convívio habitual.',
    icon: MapPin
  },
  {
    title: 'Na Paróquia de São Pedro de Sermonde',
    channel: 'Comunidade Paroquial',
    desc: 'No final das celebrações ou junto do pároco e catequese, sinalizando o nome e contacto de referência.',
    icon: Church
  },
  {
    title: 'Através de Jovens ou Familiares',
    channel: 'Rede de Proximidade',
    desc: 'Filhos, netos e vizinhos podem sinalizar um familiar sénior com consentimento prévio para que possamos reservar lugar.',
    icon: Users
  }
]
</script>

<template>
  <div class="space-y-16">
    <!-- Hero com Enquadramento Comunitário -->
    <header class="bg-slate-50 border-b border-slate-200 py-12 md:py-16">
      <div class="content-wrap space-y-5">
        <div class="flex items-center gap-2 flex-wrap">
          <Badge variant="brand">Comunidade de Sermonde</Badge>
          <Badge variant="secondary">100% Gratuito</Badge>
          <Badge variant="outline">Centro Social de Sermonde</Badge>
        </div>
        
        <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
          Participar no EntreNós
        </h1>
        
        <p class="text-base sm:text-lg text-slate-600 max-w-3xl leading-relaxed">
          O projeto junta a juventude de Sermonde e os mais velhos da freguesia em 12 workshops acolhedores. Escolha a sua forma de participar:
        </p>

        <!-- Seletor de Perfil de Participação (Tabs Limpas) -->
        <div class="pt-2 flex flex-wrap items-center gap-3" role="tablist" aria-label="Perfis de Participação">
          <button
            type="button"
            role="tab"
            :aria-selected="activeTab === 'jovem'"
            class="px-5 py-3 rounded-xl font-bold text-sm transition-all flex items-center gap-2.5 cursor-pointer shadow-xs active:scale-95"
            :class="activeTab === 'jovem'
              ? 'bg-violet-950 text-white shadow-md'
              : 'bg-white border border-slate-200 text-slate-700 hover:border-violet-300'"
            @click="activeTab = 'jovem'"
          >
            <Users :size="18" />
            <span>Sou Jovem &middot; Quero ser Voluntário</span>
          </button>

          <button
            type="button"
            role="tab"
            :aria-selected="activeTab === 'senior'"
            class="px-5 py-3 rounded-xl font-bold text-sm transition-all flex items-center gap-2.5 cursor-pointer shadow-xs active:scale-95"
            :class="activeTab === 'senior'
              ? 'bg-violet-950 text-white shadow-md'
              : 'bg-white border border-slate-200 text-slate-700 hover:border-violet-300'"
            @click="activeTab = 'senior'"
          >
            <Heart :size="18" />
            <span>Sénior / Familiar &middot; Inscrição nos Workshops</span>
          </button>
        </div>
      </div>
    </header>

    <div class="py-8 md:py-12">
      <div class="content-wrap space-y-16">

        <!-- ABA 1: JOVENS VOLUNTÁRIOS -->
        <div v-if="activeTab === 'jovem'" class="space-y-16" role="tabpanel">
          <!-- Papel dos Jovens Voluntários (Secções 1, 8 e 9 do PDF) -->
          <section aria-labelledby="youth-roles-heading" class="space-y-8">
            <div class="max-w-3xl space-y-2">
              <Badge variant="brand">Ação Prática</Badge>
              <h2 id="youth-roles-heading" class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                O que fazem os jovens no EntreNós?
              </h2>
              <p class="text-slate-600 text-sm sm:text-base leading-relaxed">
                Três eixos claros de atuação no terreno durante o trimestre do projeto-piloto no Centro Social de Sermonde.
              </p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card
                v-for="(role, idx) in youthRoles"
                :key="idx"
                class="border-slate-200 hover:border-violet-300 transition-all flex flex-col justify-between"
              >
                <CardHeader class="p-6 pb-3 space-y-3">
                  <div class="flex items-center justify-between">
                    <div class="w-10 h-10 rounded-lg bg-violet-100 text-violet-900 flex items-center justify-center shrink-0">
                      <component :is="role.icon" :size="20" />
                    </div>
                    <Badge variant="secondary" class="text-2xs font-mono font-bold">{{ role.badge }}</Badge>
                  </div>
                  <CardTitle class="text-base font-bold text-slate-900 leading-snug">{{ role.title }}</CardTitle>
                </CardHeader>
                <CardContent class="p-6 pt-0 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {{ role.desc }}
                </CardContent>
              </Card>
            </div>
          </section>

          <Separator />

          <!-- Requisitos Éticos & Metas do Piloto -->
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <!-- Requisitos e Salvaguardas -->
            <div class="lg:col-span-7 space-y-4">
              <div class="space-y-1">
                <Badge variant="outline">Salvaguarda e Ética</Badge>
                <h3 class="text-xl sm:text-2xl font-extrabold text-slate-900">
                  Critérios e Requisitos de Envolvimento
                </h3>
                <p class="text-sm text-slate-600">
                  Para garantir uma experiência segura, responsável e formativa para todos.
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
              <div class="rounded-2xl border border-slate-200/90 bg-white shadow-sm overflow-hidden flex flex-col justify-between">
                <div class="p-6 pb-4 bg-gradient-to-br from-violet-50/70 via-slate-50/50 to-white border-b border-slate-100 space-y-2">
                  <div class="flex items-center justify-between gap-2">
                    <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-2xs font-extrabold bg-violet-100 text-violet-900 font-mono">
                      <Target :size="12" class="text-violet-700" />
                      <span>Metas do Piloto</span>
                    </span>
                    <span class="text-3xs font-bold uppercase tracking-wider text-slate-600">3 Meses</span>
                  </div>
                  
                  <h3 class="text-lg font-bold text-slate-900 leading-snug">
                    Impacto Comunitário
                  </h3>
                  <p class="text-xs text-slate-600 leading-relaxed">
                    Indicadores de referência da candidatura submetida à Diocese do Porto.
                  </p>

                  <div class="grid grid-cols-2 gap-2.5 pt-2">
                    <div class="p-3 rounded-xl bg-white border border-violet-100 shadow-2xs">
                      <span class="block text-2xl font-black text-violet-950 font-mono leading-none">12</span>
                      <span class="text-2xs font-bold text-slate-700 block mt-1">Workshops</span>
                      <span class="text-3xs text-slate-600">4 sessões / mês</span>
                    </div>
                    <div class="p-3 rounded-xl bg-white border border-violet-100 shadow-2xs">
                      <span class="block text-2xl font-black text-violet-950 font-mono leading-none">120</span>
                      <span class="text-2xs font-bold text-slate-700 block mt-1">Presenças</span>
                      <span class="text-3xs text-slate-600">Mínimo planeado</span>
                    </div>
                  </div>
                </div>

                <div class="p-5 space-y-2.5 bg-white text-xs">
                  <div class="p-2.5 rounded-xl bg-slate-50/70 border border-slate-100 flex items-center justify-between gap-3">
                    <div class="flex items-center gap-2.5">
                      <div class="w-7 h-7 rounded-lg bg-violet-100/70 text-violet-800 flex items-center justify-center shrink-0">
                        <Users :size="15" />
                      </div>
                      <div>
                        <span class="font-bold text-slate-900 block leading-tight">Participantes Únicos</span>
                        <span class="text-3xs text-slate-600">Envolvimento geral</span>
                      </div>
                    </div>
                    <span class="inline-flex items-center px-2 py-0.5 rounded-md bg-white border border-slate-200/80 font-mono font-bold text-violet-900 text-2xs shadow-2xs">
                      &ge; 20 pessoas <span class="text-slate-600 font-normal ml-1">(&ge; 10 idosos)</span>
                    </span>
                  </div>

                  <div class="p-2.5 rounded-xl bg-slate-50/70 border border-slate-100 flex items-center justify-between gap-3">
                    <div class="flex items-center gap-2.5">
                      <div class="w-7 h-7 rounded-lg bg-sky-100/70 text-sky-800 flex items-center justify-center shrink-0">
                        <Smartphone :size="15" />
                      </div>
                      <div>
                        <span class="font-bold text-slate-900 block leading-tight">Apoio ao Smartphone</span>
                        <span class="text-3xs text-slate-600">Inclusão digital sénior</span>
                      </div>
                    </div>
                    <span class="inline-flex items-center px-2 py-0.5 rounded-md bg-white border border-slate-200/80 font-mono font-bold text-sky-950 text-2xs shadow-2xs">
                      3 oficinas <span class="text-slate-600 font-normal ml-1">(1 por mês)</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Caixa de Enquadramento Formal e Contacto -->
          <div class="p-6 sm:p-8 rounded-2xl bg-violet-50/70 border border-violet-200/80 space-y-4">
            <div class="flex items-start gap-3.5">
              <div class="w-10 h-10 rounded-full bg-violet-900 text-white flex items-center justify-center shrink-0 mt-0.5">
                <ShieldCheck :size="20" />
              </div>
              <div class="space-y-2">
                <h3 class="text-lg font-bold text-slate-900">
                  Como entrar em contacto com o Grupo de Jovens
                </h3>
                <p class="text-sm text-slate-700 leading-relaxed">
                  Para te juntares à equipa de voluntários de Sermonde, fala diretamente com o Grupo de Jovens nas atividades habituais da paróquia ou através das nossas redes sociais oficiais.
                </p>
                <div class="pt-2 flex items-center gap-3 flex-wrap">
                  <a
                    :href="SITE_INFO.gjsUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-violet-950 hover:bg-violet-900 text-white font-semibold text-sm transition-all active:scale-95 cursor-pointer shadow-xs"
                  >
                    <span>Página do Grupo de Jovens</span>
                    <ArrowRight :size="14" />
                  </a>
                  <RouterLink
                    to="/como-funciona"
                    class="inline-flex items-center px-4 py-2.5 rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold text-sm transition-all active:scale-95 cursor-pointer bg-white"
                  >
                    <span>Ver o Projeto</span>
                  </RouterLink>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- ABA 2: SENIORES E FAMÍLIAS -->
        <div v-else class="space-y-16" role="tabpanel">
          <section aria-labelledby="seniors-heading" class="space-y-8">
            <div class="max-w-3xl space-y-2">
              <Badge variant="brand">Sem Barreiras Tecnológicas</Badge>
              <h2 id="seniors-heading" class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Como participar ou inscrever um sénior familiar?
              </h2>
              <p class="text-slate-600 text-sm sm:text-base leading-relaxed">
                As sessões são 100% gratuitas, realizadas no Centro Social de Sermonde, com acessibilidade total e apoio paciente. Não é necessária internet nem preenchimento online.
              </p>
            </div>

            <!-- 3 Canais de Inscrição Simples -->
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card
                v-for="(step, idx) in seniorRegistrationSteps"
                :key="idx"
                class="border-slate-200 hover:border-violet-300 transition-all"
              >
                <CardHeader class="p-6 pb-3 space-y-3">
                  <div class="w-10 h-10 rounded-lg bg-violet-100 text-violet-900 flex items-center justify-center shrink-0">
                    <component :is="step.icon" :size="20" />
                  </div>
                  <Badge variant="secondary" class="text-2xs font-mono font-bold">{{ step.channel }}</Badge>
                  <CardTitle class="text-base font-bold text-slate-900">{{ step.title }}</CardTitle>
                </CardHeader>
                <CardContent class="p-6 pt-0 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {{ step.desc }}
                </CardContent>
              </Card>
            </div>
          </section>

          <!-- Garantias de Acolhimento Sénior -->
          <div class="rounded-2xl border border-violet-200 bg-violet-50/50 p-6 sm:p-8 space-y-4">
            <div class="flex items-center gap-2">
              <ShieldCheck :size="20" class="text-violet-900" />
              <h3 class="text-base sm:text-lg font-bold text-slate-900">
                Garantias de Conforto e Segurança para os Seniores
              </h3>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs sm:text-sm text-slate-700">
              <div class="flex items-start gap-2">
                <CheckCircle2 :size="16" class="text-violet-900 shrink-0 mt-0.5" />
                <span><strong>Espaço Acessível:</strong> Centro Social de Sermonde com plataforma elevatória.</span>
              </div>
              <div class="flex items-start gap-2">
                <CheckCircle2 :size="16" class="text-violet-900 shrink-0 mt-0.5" />
                <span><strong>Sem Riscos Digitais:</strong> Nunca mexemos em dinheiro, bancos ou senhas.</span>
              </div>
              <div class="flex items-start gap-2">
                <CheckCircle2 :size="16" class="text-violet-900 shrink-0 mt-0.5" />
                <span><strong>Ritmo Calmo:</strong> Mentoria passo a passo respeitando o tempo de cada pessoa.</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>
