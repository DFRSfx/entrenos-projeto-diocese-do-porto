<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import {
  Users,
  Smartphone,
  Heart,
  CheckCircle2,
  ShieldCheck,
  Award,
  Send,
  ArrowRight,
  Clock,
  FileCheck,
  Check,
  Footprints,
  CalendarCheck
} from 'lucide-vue-next'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import TurnstileWidget from '@/components/TurnstileWidget.vue'
import { sendEmailNotification } from '@/services/emailService'

const route = useRoute()

// Baseado estritamente nas Secções 2, 3 e 4 do PDF Oficial
const volunteerStories = [
  {
    icon: Heart,
    title: 'Apoio Humano: Visitas & Companhia',
    badge: 'Apoio Humano',
    desc: 'Conversar, acompanhar, ouvir e criar relações de confiança no domicílio ou na comunidade.'
  },
  {
    icon: Smartphone,
    title: 'Apoio Digital: Telemóveis & Chamadas',
    badge: 'Apoio Digital',
    desc: 'Ajuda prática com telemóveis, chamadas, serviços online e segurança digital sem complicação.'
  },
  {
    icon: Footprints,
    title: 'Atividades Intergeracionais & Caminhadas',
    badge: 'Comunidade',
    desc: 'Passeios de proximidade, convívio e partilha mútua de experiências e aprendizagens.'
  }
]

// Baseado estritamente nas Secções 6 e 7 do PDF Oficial
const requirements = [
  'Jovens preferencialmente entre os 13 e os 30 anos (Secção 7 do PDF)',
  'Menores de 18 anos não realizam visitas individuais (sempre em grupo, dupla ou com adulto responsável)',
  'Autorização expressa dos encarregados de educação para a participação de menores',
  'Participação na sessão de orientação sobre confidencialidade, limites e comunicação',
  'Cumprimento rigoroso das salvaguardas (não emprestar dinheiro, gerir contas nem medicar)'
]

const pilotFacts = [
  'Meta inicial do piloto: 15 jovens voluntários participantes',
  'Acompanhamento de 10 pessoas idosas em Sermonde ao longo de 3 meses',
  'Entre 100 e 120 momentos de contacto previstos na fase piloto',
  'Realização de 4 sessões de inclusão digital e articulação com entidade local parceira'
]

// Formulário de Inscrição
const form = ref({
  fullName: '',
  age: '',
  phone: '',
  email: '',
  availability: 'Fins de semana (Sábado/Domingo)',
  interests: ['conversa', 'digital'],
  notes: ''
})

const isSubmitted = ref(false)
const isSubmitting = ref(false)
const errorMessage = ref('')
const turnstileToken = ref('')
const turnstileRef = ref<InstanceType<typeof TurnstileWidget> | null>(null)

const toggleInterest = (val: string) => {
  const idx = form.value.interests.indexOf(val)
  if (idx > -1) {
    form.value.interests.splice(idx, 1)
  } else {
    form.value.interests.push(val)
  }
}

const handleHashScroll = () => {
  if (route.hash === '#inscricao') {
    setTimeout(() => {
      const el = document.getElementById('inscricao')
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        const input = document.getElementById('fullName') as HTMLInputElement | null
        if (input) {
          input.focus({ preventScroll: true })
        }
      }
    }, 150)
  }
}

onMounted(() => {
  handleHashScroll()
})

watch(() => route.hash, () => {
  handleHashScroll()
})

const handleSubmit = async () => {
  errorMessage.value = ''
  if (!form.value.fullName || !form.value.phone || !form.value.age) {
    errorMessage.value = 'Por favor, preenche todos os campos obrigatórios assinalados com *.'
    return
  }

  if (!turnstileToken.value) {
    errorMessage.value = 'Por favor, aguarda a conclusão da verificação de segurança anti-bot.'
    return
  }

  isSubmitting.value = true
  try {
    const result = await sendEmailNotification({
      type: 'volunteer_signup',
      turnstileToken: turnstileToken.value,
      data: {
        fullName: form.value.fullName,
        age: form.value.age,
        phone: form.value.phone,
        email: form.value.email,
        availability: form.value.availability,
        interests: [...form.value.interests],
        notes: form.value.notes
      }
    })

    if (!result.success) {
      errorMessage.value = result.message
      return
    }

    isSubmitted.value = true
  } catch (err: any) {
    errorMessage.value = err?.message || 'Ocorreu um erro ao submeter a inscrição.'
  } finally {
    isSubmitting.value = false
  }
}

const resetForm = () => {
  form.value = {
    fullName: '',
    age: '',
    phone: '',
    email: '',
    availability: 'Fins de semana (Sábado/Domingo)',
    interests: ['conversa', 'digital'],
    notes: ''
  }
  turnstileToken.value = ''
  turnstileRef.value?.reset()
  isSubmitted.value = false
}
</script>

<template>
  <div class="bg-white min-h-screen">
    
    <!-- Hero com Informação Estritamente Oficial -->
    <header class="py-12 md:py-20 border-b border-slate-200 bg-slate-50">
      <div class="content-wrap">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div class="lg:col-span-7 space-y-6">
            <div class="space-y-3">
              <div class="flex items-center gap-2 flex-wrap">
                <Badge variant="brand">Voluntariado Jovem</Badge>
                <Badge variant="outline">Sermonde (São Pedro)</Badge>
                <Badge variant="secondary">13 aos 30 anos</Badge>
              </div>

              <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Faz a diferença na vida dos mais velhos da nossa terra.
              </h1>

              <p class="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                O <strong class="text-slate-900 font-semibold">EntreNós</strong> convida os jovens da Paróquia de Sermonde a dedicarem momentos simples do seu tempo para combater o isolamento, partilhar histórias e ensinar competências digitais úteis.
              </p>
            </div>

            <div class="flex flex-wrap items-center gap-3 pt-2">
              <Button as="a" href="#inscricao" size="lg" class="bg-violet-900 hover:bg-violet-950 text-white font-bold inline-flex items-center gap-2">
                <span>Fazer Inscrição Agora</span>
                <ArrowRight :size="16" aria-hidden="true" />
              </Button>
              <Button as="a" href="/como-funciona" variant="outline" size="lg" class="text-slate-700 font-semibold">
                <span>Conhecer o Funcionamento</span>
              </Button>
            </div>
          </div>

          <!-- Metas do Piloto (Secção 8 do PDF) -->
          <div class="lg:col-span-5">
            <Card class="border-slate-300 shadow-sm bg-white">
              <CardHeader class="p-6 pb-4">
                <Badge variant="outline" class="w-max mb-1 font-mono text-2xs">Metas do Piloto (Secção 8 do PDF)</Badge>
                <CardTitle class="text-lg font-bold text-slate-900">Dimensão do Projeto Inicial</CardTitle>
                <CardDescription class="text-xs text-slate-600">
                  Planeado para 3 meses com acompanhamento direto da comunidade e parceiros.
                </CardDescription>
              </CardHeader>
              <Separator />
              <CardContent class="p-6 space-y-3">
                <div v-for="fact in pilotFacts" :key="fact" class="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                  <CheckCircle2 :size="16" class="text-violet-900 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{{ fact }}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </header>

    <!-- Secção Áreas de Atuação do Projeto -->
    <section class="py-16 bg-white border-b border-slate-200" aria-labelledby="areas-heading">
      <div class="content-wrap space-y-10">
        <div class="max-w-2xl">
          <Badge variant="outline" class="mb-2">Âmbito de Ação</Badge>
          <h2 id="areas-heading" class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            As duas frentes de proximidade do EntreNós
          </h2>
          <p class="text-sm sm:text-base text-slate-600 mt-2">
            A iniciativa combina apoio humano e inclusão digital prática (Secção 3 do PDF).
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card
            v-for="story in volunteerStories"
            :key="story.title"
            class="border-slate-200 bg-white hover:border-violet-300 transition-all hover:shadow-xs"
          >
            <CardHeader class="p-6 pb-3">
              <div class="w-10 h-10 rounded-lg bg-violet-50 text-violet-900 flex items-center justify-center mb-3 border border-violet-100" aria-hidden="true">
                <component :is="story.icon" :size="20" />
              </div>
              <Badge variant="outline" class="w-max mb-1 font-mono text-2xs">{{ story.badge }}</Badge>
              <CardTitle class="text-base font-bold text-slate-900">{{ story.title }}</CardTitle>
            </CardHeader>
            <CardContent class="p-6 pt-0">
              <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">{{ story.desc }}</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>

    <!-- Secção Formulário & Requisitos do PDF -->
    <section id="inscricao" class="py-16 md:py-24 bg-slate-50" aria-labelledby="form-heading" tabindex="-1">
      <div class="content-wrap">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          
          <!-- Coluna Esquerda: Requisitos Oficiais de Segurança do PDF -->
          <div class="lg:col-span-5 space-y-6">
            <div class="space-y-2">
              <Badge variant="outline">Salvaguardas Oficiais</Badge>
              <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Requisitos e regras de participação
              </h2>
              <p class="text-sm text-slate-600 leading-relaxed">
                Diretrizes formais constantes na Secção 6 do documento oficial de candidatura do projeto:
              </p>
            </div>

            <!-- Card Requisitos -->
            <Card class="border-slate-200 bg-white">
              <CardHeader class="p-5 pb-3">
                <CardTitle class="text-base font-bold text-slate-900 flex items-center gap-2">
                  <ShieldCheck :size="18" class="text-violet-900" aria-hidden="true" />
                  <span>Condições do Voluntariado (PDF)</span>
                </CardTitle>
              </CardHeader>
              <CardContent class="p-5 pt-0 space-y-2.5">
                <div v-for="req in requirements" :key="req" class="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                  <CheckCircle2 :size="16" class="text-violet-900 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{{ req }}</span>
                </div>
              </CardContent>
            </Card>

            <div class="p-4 rounded-lg bg-violet-50/70 border border-violet-100 text-xs text-violet-950 italic">
              «Nenhuma pessoa deve sentir que está sozinha na sua própria comunidade.»
              <span class="block mt-1 font-semibold not-italic text-violet-900">— Conclusão do Dossiê Oficial EntreNós (Secção 15)</span>
            </div>
          </div>

          <!-- Coluna Direita: O Formulário de Inscrição em Shadcn Card -->
          <div class="lg:col-span-7">
            <Card class="border-slate-300 shadow-md bg-white">
              <CardHeader class="p-6 sm:p-8 pb-4">
                <div class="flex items-center justify-between">
                  <CardTitle id="form-heading" class="text-xl sm:text-2xl font-extrabold text-slate-900">
                    Ficha de Inscrição de Jovem Voluntário
                  </CardTitle>
                  <Badge variant="brand">Projeto-Piloto</Badge>
                </div>
                <CardDescription class="text-sm text-slate-600 mt-1">
                  Preenche os teus dados para integrares a rede local do EntreNós em Sermonde.
                </CardDescription>
              </CardHeader>

              <Separator />

              <CardContent class="p-6 sm:p-8 pt-6">
                <!-- Mensagem de Sucesso -->
                <div
                  v-if="isSubmitted"
                  class="p-6 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-950 space-y-4"
                  role="status"
                  aria-live="polite"
                >
                  <div class="flex items-center gap-3">
                    <CheckCircle2 :size="28" class="text-emerald-600 shrink-0" aria-hidden="true" />
                    <div>
                      <h3 class="text-lg font-bold text-emerald-950">Inscrição registada com sucesso!</h3>
                      <p class="text-sm text-emerald-800 mt-1">
                        Os teus dados foram encaminhados diretamente para a <strong>Paróquia de Sermonde</strong> (paroquia@sermonde.pt). Serás contactado através de <strong>{{ form.phone }}</strong> pelo responsável do projeto.
                      </p>
                    </div>
                  </div>
                  <Button type="button" variant="outline" class="border-emerald-300 text-emerald-900 hover:bg-emerald-100" @click="resetForm">
                    <span>Submeter outra inscrição</span>
                    <ArrowRight :size="14" aria-hidden="true" />
                  </Button>
                </div>

                <!-- Formulário Ativo -->
                <form
                  v-else
                  class="space-y-5"
                  :aria-busy="isSubmitting"
                  @submit.prevent="handleSubmit"
                >
                  <div
                    v-if="errorMessage"
                    class="p-3.5 rounded-md bg-red-50 border border-red-200 text-red-800 text-xs font-semibold"
                    role="alert"
                    aria-live="assertive"
                  >
                    {{ errorMessage }}
                  </div>

                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div class="space-y-1.5 sm:col-span-2">
                      <label for="fullName" class="text-xs font-bold text-slate-900 uppercase tracking-wide">
                        Nome Completo <span class="text-red-500" aria-hidden="true">*</span>
                      </label>
                      <input
                        id="fullName"
                        v-model="form.fullName"
                        type="text"
                        required
                        aria-required="true"
                        autocomplete="name"
                        class="w-full h-10 px-3 rounded-md border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-600 focus:border-transparent transition-all"
                        placeholder="Ex.: Maria Francisca Soares"
                      />
                    </div>

                    <div class="space-y-1.5">
                      <label for="age" class="text-xs font-bold text-slate-900 uppercase tracking-wide">
                        Idade (13–30 anos) <span class="text-red-500" aria-hidden="true">*</span>
                      </label>
                      <input
                        id="age"
                        v-model="form.age"
                        type="number"
                        min="13"
                        max="30"
                        required
                        aria-required="true"
                        aria-describedby="age-hint"
                        class="w-full h-10 px-3 rounded-md border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-600 focus:border-transparent transition-all"
                        placeholder="Ex.: 17"
                      />
                      <p id="age-hint" class="text-2xs text-slate-500">Preferencialmente entre os 13 e os 30 anos (Secção 7 do PDF).</p>
                    </div>

                    <div class="space-y-1.5">
                      <label for="phone" class="text-xs font-bold text-slate-900 uppercase tracking-wide">
                        Telemóvel <span class="text-red-500" aria-hidden="true">*</span>
                      </label>
                      <input
                        id="phone"
                        v-model="form.phone"
                        type="tel"
                        required
                        aria-required="true"
                        autocomplete="tel"
                        class="w-full h-10 px-3 rounded-md border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-600 focus:border-transparent transition-all"
                        placeholder="912 345 678"
                      />
                    </div>

                    <div class="space-y-1.5 sm:col-span-2">
                      <label for="email" class="text-xs font-bold text-slate-900 uppercase tracking-wide">
                        Email (Opcional)
                      </label>
                      <input
                        id="email"
                        v-model="form.email"
                        type="email"
                        autocomplete="email"
                        class="w-full h-10 px-3 rounded-md border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-600 focus:border-transparent transition-all"
                        placeholder="teu.email@exemplo.pt"
                      />
                    </div>
                  </div>

                  <!-- Interesses com Fieldset e Checkboxes Acessíveis -->
                  <fieldset class="space-y-2 pt-2 border-0 p-0 m-0">
                    <legend class="text-xs font-bold text-slate-900 uppercase tracking-wide block mb-1">
                      Áreas de Apoio Previstas no PDF
                    </legend>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        role="checkbox"
                        :aria-checked="form.interests.includes('conversa')"
                        class="flex items-center gap-2 p-2.5 rounded-md border text-left text-xs transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-violet-600"
                        :class="form.interests.includes('conversa') ? 'border-violet-600 bg-violet-50 text-violet-950 font-semibold' : 'border-slate-200 text-slate-700 hover:bg-slate-50'"
                        @click="toggleInterest('conversa')"
                        @keydown.space.prevent="toggleInterest('conversa')"
                        @keydown.enter.prevent="toggleInterest('conversa')"
                      >
                        <Check v-if="form.interests.includes('conversa')" :size="14" class="text-violet-700 shrink-0" aria-hidden="true" />
                        <span v-else class="w-3.5 shrink-0" aria-hidden="true"></span>
                        <span>Apoio Humano (Visitas, conversa e caminhadas)</span>
                      </button>

                      <button
                        type="button"
                        role="checkbox"
                        :aria-checked="form.interests.includes('digital')"
                        class="flex items-center gap-2 p-2.5 rounded-md border text-left text-xs transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-violet-600"
                        :class="form.interests.includes('digital') ? 'border-violet-600 bg-violet-50 text-violet-950 font-semibold' : 'border-slate-200 text-slate-700 hover:bg-slate-50'"
                        @click="toggleInterest('digital')"
                        @keydown.space.prevent="toggleInterest('digital')"
                        @keydown.enter.prevent="toggleInterest('digital')"
                      >
                        <Check v-if="form.interests.includes('digital')" :size="14" class="text-violet-700 shrink-0" aria-hidden="true" />
                        <span v-else class="w-3.5 shrink-0" aria-hidden="true"></span>
                        <span>Apoio Digital (Telemóvel, chamadas e serviços)</span>
                      </button>
                    </div>
                  </fieldset>

                  <!-- Disponibilidade -->
                  <div class="space-y-1.5 pt-2">
                    <label for="availability" class="text-xs font-bold text-slate-900 uppercase tracking-wide">
                      Disponibilidade Estimada
                    </label>
                    <input
                      id="availability"
                      v-model="form.availability"
                      type="text"
                      class="w-full h-10 px-3 rounded-md border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-600 focus:border-transparent transition-all"
                      placeholder="Ex.: Sábados à tarde, 2 horas semanais"
                    />
                  </div>

                  <!-- Notas / Observações -->
                  <div class="space-y-1.5">
                    <label for="notes" class="text-xs font-bold text-slate-900 uppercase tracking-wide">
                      Observações ou Questões
                    </label>
                    <textarea
                      id="notes"
                      v-model="form.notes"
                      rows="2"
                      class="w-full p-3 rounded-md border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-600 focus:border-transparent transition-all resize-none"
                      placeholder="Alguma nota adicional..."
                    ></textarea>
                  </div>

                  <!-- Widget Cloudflare Turnstile -->
                  <div class="pt-2">
                    <TurnstileWidget
                      ref="turnstileRef"
                      v-model="turnstileToken"
                    />
                  </div>

                  <!-- Botão de Submissão -->
                  <Button
                    type="submit"
                    size="lg"
                    :disabled="isSubmitting"
                    class="w-full bg-violet-900 hover:bg-violet-950 text-white font-bold inline-flex items-center justify-center gap-2 mt-2 cursor-pointer"
                  >
                    <span v-if="isSubmitting">A enviar para a Paróquia de Sermonde...</span>
                    <span v-else>Submeter Inscrição</span>
                    <Send :size="16" aria-hidden="true" />
                  </Button>
                  
                  <p class="text-2xs text-slate-500 text-center">
                    Os dados recolhidos destinam-se exclusivamente à gestão do voluntariado do EntreNós pela Paróquia de Sermonde (Secção 6 do PDF).
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>

        </div>
      </div>
    </section>

  </div>
</template>
