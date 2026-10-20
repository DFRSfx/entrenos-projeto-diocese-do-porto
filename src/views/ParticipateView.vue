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
  HeartHandshake,
  Target,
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
</script>

<template>
  <div class="space-y-16">
    <!-- Hero com Enquadramento Comunitário -->
    <header class="bg-slate-50 border-b border-slate-200 py-12 md:py-16">
      <div class="content-wrap space-y-4">
        <div class="flex items-center gap-2 flex-wrap">
          <Badge variant="brand">Voluntariado Comunitário</Badge>
          <Badge variant="secondary">Juventude de Sermonde</Badge>
          <Badge variant="outline">Pastoral Juvenil & Social</Badge>
        </div>
        
        <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
          Participar e envolver-se no EntreNós
        </h1>
        
        <p class="text-base sm:text-lg text-slate-600 max-w-3xl leading-relaxed">
          O projeto assenta na energia dos jovens de Sermonde em diálogo com as pessoas mais velhas da freguesia, criando laços humanos duradouros através de 12 workshops comunitários gratuitos.
        </p>

        <div class="pt-2 flex flex-wrap items-center gap-3">
          <RouterLink to="/como-funciona">
            <Button size="lg" class="bg-violet-900 hover:bg-violet-950 text-white font-semibold inline-flex items-center gap-2">
              <span>Como Funcionam os Workshops</span>
              <ArrowRight :size="16" />
            </Button>
          </RouterLink>
          <RouterLink to="/pedir-apoio">
            <Button variant="outline" size="lg" class="font-semibold text-slate-700 gap-2">
              <Heart :size="16" class="text-violet-900" />
              <span>Sugerir Participante Sénior</span>
            </Button>
          </RouterLink>
        </div>
      </div>
    </header>

    <main class="py-14 md:py-20">
      <div class="content-wrap space-y-16">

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

          <!-- Metas Propostas do Piloto — Editorial Targets Showcase (Anti-Slop Redesign) -->
          <div class="lg:col-span-5">
            <div class="rounded-2xl border border-slate-200/90 bg-white shadow-sm overflow-hidden flex flex-col justify-between">
              <!-- Top Accent & Kicker -->
              <div class="p-6 pb-4 bg-gradient-to-br from-violet-50/70 via-slate-50/50 to-white border-b border-slate-100 space-y-2">
                <div class="flex items-center justify-between gap-2">
                  <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-2xs font-extrabold bg-violet-100 text-violet-900 font-mono">
                    <Target :size="12" class="text-violet-700" />
                    <span>Metas do Piloto</span>
                  </span>
                  <span class="text-3xs font-bold uppercase tracking-wider text-slate-600">Secção 10</span>
                </div>
                
                <h3 class="text-lg font-bold text-slate-900 leading-snug">
                  Planeamento para 3 Meses
                </h3>
                <p class="text-xs text-slate-600 leading-relaxed">
                  Indicadores de referência da candidatura submetida à Diocese do Porto.
                </p>

                <!-- 2 KPIs Principais de Destaque -->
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

              <!-- Lista Estruturada de Metas Operacionais -->
              <div class="p-5 space-y-2.5 bg-white text-xs">
                <!-- Meta 1: Participantes Únicos -->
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
                    ≥ 20 pessoas <span class="text-slate-600 font-normal ml-1">(≥ 10 idosos)</span>
                  </span>
                </div>

                <!-- Meta 2: Oficinas de Telemóvel -->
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

                <!-- Meta 3: Continuidade Relacional -->
                <div class="p-2.5 rounded-xl bg-slate-50/70 border border-slate-100 flex items-center justify-between gap-3">
                  <div class="flex items-center gap-2.5">
                    <div class="w-7 h-7 rounded-lg bg-rose-100/70 text-rose-800 flex items-center justify-center shrink-0">
                      <Heart :size="15" />
                    </div>
                    <div>
                      <span class="font-bold text-slate-900 block leading-tight">Continuidade Relacional</span>
                      <span class="text-3xs text-slate-600">Vínculo intergeracional</span>
                    </div>
                  </div>
                  <span class="inline-flex items-center px-2 py-0.5 rounded-md bg-white border border-slate-200/80 font-mono font-bold text-rose-950 text-2xs shadow-2xs">
                    ≥ 5 idosos <span class="text-slate-600 font-normal ml-1">(em 3+ sessões)</span>
                  </span>
                </div>
              </div>

              <!-- Rodapé de Acompanhamento -->
              <div class="px-5 py-3 bg-slate-50/80 border-t border-slate-100 text-3xs text-slate-600 flex items-center justify-between">
                <span>Avaliação contínua por sessão</span>
                <span class="font-semibold text-violet-900">Centro Social</span>
              </div>
            </div>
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
                <RouterLink to="/como-funciona">
                  <Button variant="ghost" size="sm" class="font-semibold text-violet-900">
                    <span>Metodologia dos Workshops</span>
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
