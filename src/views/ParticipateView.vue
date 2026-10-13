<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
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

const volunteerStories = [
  {
    icon: Heart,
    title: 'Conversa & Escuta Atenta',
    badge: 'Relação Humana',
    desc: 'Ouvir memórias de outros tempos, fazer companhia num final de tarde e criar um laço genuíno de afeto entre gerações.'
  },
  {
    icon: Smartphone,
    title: 'Literacia Digital Prática',
    badge: 'Apoio Útil',
    desc: 'Ajudar a fazer uma videochamada no WhatsApp com os netos, rever fotografias de família e tirar dúvidas simples no telemóvel.'
  },
  {
    icon: Footprints,
    title: 'Passeios & Convívio',
    badge: 'Vida Local',
    desc: 'Dar uma caminhada calma pelo centro de Sermonde ou colaborar nos pequenos lanches intergeracionais organizados na paróquia.'
  }
]

const requirements = [
  'Vontade sincera de escutar com respeito e afeto',
  'Disponibilidade de ~2 horas por semana (habitualmente aos sábados)',
  'Para menores de 18 anos: autorização escrita dos pais/encarregados',
  'Gosto por trabalhar em equipa (as visitas são sempre em duplas)'
]

const benefits = [
  'Certificado oficial de voluntariado emitido pela paróquia',
  'Formação prévia em escuta ativa e relacionamento humano',
  'Acompanhamento contínuo por animadores adultos da comunidade',
  'Uma experiência marcante que enriquece o teu percurso pessoal'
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

const toggleInterest = (val: string) => {
  const idx = form.value.interests.indexOf(val)
  if (idx > -1) {
    form.value.interests.splice(idx, 1)
  } else {
    form.value.interests.push(val)
  }
}

const handleSubmit = () => {
  errorMessage.value = ''
  if (!form.value.fullName || !form.value.phone || !form.value.age) {
    errorMessage.value = 'Por favor, preenche todos os campos obrigatórios assinalados com *.'
    return
  }

  isSubmitting.value = true
  setTimeout(() => {
    isSubmitting.value = false
    isSubmitted.value = true
  }, 400)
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
  isSubmitted.value = false
}
</script>

<template>
  <div class="bg-white min-h-screen">
    
    <!-- Hero com Layout Asimétrico e Ação Imediata -->
    <header class="py-14 md:py-20 bg-slate-50 border-b border-slate-200">
      <div class="content-wrap">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          <!-- Coluna Esquerda: Texto Direto e Ação -->
          <div class="lg:col-span-7 space-y-6">
            <div class="space-y-3">
              <Badge variant="brand">Voluntariado Paroquial · Sermonde</Badge>
              <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                2 horas por semana podem transformar o dia de alguém.
              </h1>
              <p class="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                Não precisas de competências especiais: um sorriso sincero, paciência para escutar e vontade de aprender chegam para quebrar o isolamento de um sénior na nossa freguesia.
              </p>
            </div>

            <div class="flex flex-wrap items-center gap-3 pt-2">
              <Button as="a" href="#inscricao" size="lg" class="bg-violet-900 hover:bg-violet-950 text-white font-semibold inline-flex items-center gap-2">
                <span class="text-white">Quero ser Voluntário</span>
                <ArrowRight :size="16" class="text-white" />
              </Button>
              <Button as="a" href="/como-funciona" variant="outline" size="lg" class="text-slate-700 font-semibold">
                <span>Ver Como Funciona</span>
              </Button>
            </div>
          </div>

          <!-- Coluna Direita: Card Shadcn de Compromisso Rápido -->
          <div class="lg:col-span-5">
            <Card class="border-slate-300 shadow-sm bg-white">
              <CardHeader class="p-6 pb-4">
                <div class="flex items-center justify-between">
                  <CardTitle class="text-lg font-bold text-slate-900">
                    O que esperar do voluntariado
                  </CardTitle>
                  <Badge variant="secondary" class="font-semibold text-xs">Simples & Seguro</Badge>
                </div>
                <CardDescription class="text-xs text-slate-500 mt-1">
                  Diretrizes fundamentais para todos os jovens participantes.
                </CardDescription>
              </CardHeader>
              <Separator />
              <CardContent class="p-6 py-4 space-y-3.5">
                <div class="flex items-start gap-3">
                  <div class="p-2 rounded-md bg-violet-50 text-violet-900 shrink-0 border border-violet-100">
                    <Users :size="17" />
                  </div>
                  <div>
                    <h4 class="text-sm font-bold text-slate-900">Sempre em Duplas</h4>
                    <p class="text-xs text-slate-600">Nunca visitas sozinho. Vais sempre acompanhado por outro jovem voluntário.</p>
                  </div>
                </div>

                <div class="flex items-start gap-3">
                  <div class="p-2 rounded-md bg-violet-50 text-violet-900 shrink-0 border border-violet-100">
                    <Clock :size="17" />
                  </div>
                  <div>
                    <h4 class="text-sm font-bold text-slate-900">2 Horas por Semana</h4>
                    <p class="text-xs text-slate-600">Habitualmente aos sábados à tarde, sem comprometer a escola ou a família.</p>
                  </div>
                </div>

                <div class="flex items-start gap-3">
                  <div class="p-2 rounded-md bg-violet-50 text-violet-900 shrink-0 border border-violet-100">
                    <ShieldCheck :size="17" />
                  </div>
                  <div>
                    <h4 class="text-sm font-bold text-slate-900">Acompanhamento Paroquial</h4>
                    <p class="text-xs text-slate-600">Supervisão contínua e apoio permanente de animadores adultos responsáveis.</p>
                  </div>
                </div>

                <div class="flex items-start gap-3">
                  <div class="p-2 rounded-md bg-violet-50 text-violet-900 shrink-0 border border-violet-100">
                    <FileCheck :size="17" />
                  </div>
                  <div>
                    <h4 class="text-sm font-bold text-slate-900">Certificado Oficial</h4>
                    <p class="text-xs text-slate-600">Certificação formal de voluntariado paroquial com horas reconhecidas.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

        </div>
      </div>
    </header>

    <!-- Secção O que vais viver (Cards Shadcn) -->
    <section class="py-16 bg-white border-b border-slate-200">
      <div class="content-wrap space-y-10">
        <div class="max-w-2xl">
          <Badge variant="outline" class="mb-2">A Experiência no Terreno</Badge>
          <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Como é uma tarde de voluntariado no EntreNós?
          </h2>
          <p class="text-sm sm:text-base text-slate-600 mt-2">
            Cada encontro é simples, acolhedor e focado no bem-estar mútuo de quem visita e de quem recebe.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card
            v-for="story in volunteerStories"
            :key="story.title"
            class="border-slate-200 hover:border-violet-300 transition-all hover:shadow-xs"
          >
            <CardHeader class="p-6 pb-3 space-y-3">
              <div class="flex items-center justify-between">
                <div class="p-2.5 rounded-lg bg-violet-50 text-violet-900 border border-violet-100">
                  <component :is="story.icon" :size="20" />
                </div>
                <Badge variant="secondary" class="text-2xs font-semibold">{{ story.badge }}</Badge>
              </div>
              <CardTitle class="text-lg font-bold text-slate-900">{{ story.title }}</CardTitle>
            </CardHeader>
            <CardContent class="p-6 pt-0">
              <p class="text-sm text-slate-600 leading-relaxed">{{ story.desc }}</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>

    <!-- Split Section: Requisitos (Esquerda) + Formulário Direto (Direita) -->
    <section id="inscricao" class="py-16 md:py-20 bg-slate-50">
      <div class="content-wrap">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          <!-- Coluna Esquerda: Requisitos e Benefícios -->
          <div class="lg:col-span-5 space-y-6">
            <div class="space-y-2">
              <Badge variant="outline">Guia de Adesão</Badge>
              <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                O que deves saber antes de dar o primeiro passo
              </h2>
              <p class="text-sm text-slate-600 leading-relaxed">
                Queremos que te sintas totalmente apoiado. Antes da primeira visita, terás uma sessão de acolhimento e preparação com a equipa paroquial.
              </p>
            </div>

            <!-- Card Requisitos -->
            <Card class="border-slate-200 bg-white">
              <CardHeader class="p-5 pb-3">
                <CardTitle class="text-base font-bold text-slate-900 flex items-center gap-2">
                  <ShieldCheck :size="18" class="text-violet-900" />
                  <span>O que procuramos</span>
                </CardTitle>
              </CardHeader>
              <CardContent class="p-5 pt-0 space-y-2.5">
                <div v-for="req in requirements" :key="req" class="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                  <CheckCircle2 :size="16" class="text-violet-900 shrink-0 mt-0.5" />
                  <span>{{ req }}</span>
                </div>
              </CardContent>
            </Card>

            <!-- Card Benefícios -->
            <Card class="border-slate-200 bg-white">
              <CardHeader class="p-5 pb-3">
                <CardTitle class="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Award :size="18" class="text-emerald-700" />
                  <span>O que ganhas nesta missão</span>
                </CardTitle>
              </CardHeader>
              <CardContent class="p-5 pt-0 space-y-2.5">
                <div v-for="ben in benefits" :key="ben" class="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                  <CheckCircle2 :size="16" class="text-emerald-600 shrink-0 mt-0.5" />
                  <span>{{ ben }}</span>
                </div>
              </CardContent>
            </Card>

            <div class="p-4 rounded-lg bg-violet-50/70 border border-violet-100 text-xs text-violet-950 italic">
              "No EntreNós aprendemos que estar presente e ouvir com atenção é a maior ajuda que podemos dar a quem vive só."
              <span class="block mt-1 font-semibold not-italic text-violet-900">— Equipa do Grupo de Jovens de Sermonde</span>
            </div>
          </div>

          <!-- Coluna Direita: O Formulário de Inscrição em Shadcn Card -->
          <div class="lg:col-span-7">
            <Card class="border-slate-300 shadow-md bg-white">
              <CardHeader class="p-6 sm:p-8 pb-4">
                <div class="flex items-center justify-between">
                  <CardTitle class="text-xl sm:text-2xl font-extrabold text-slate-900">
                    Ficha de Inscrição de Voluntário
                  </CardTitle>
                  <Badge variant="brand">Piloto 2026</Badge>
                </div>
                <CardDescription class="text-sm text-slate-600 mt-1">
                  Preenche os teus dados. Entraremos em contacto nos próximos dias para agendar a conversa de boas-vindas.
                </CardDescription>
              </CardHeader>

              <Separator />

              <CardContent class="p-6 sm:p-8 pt-6">
                <!-- Mensagem de Sucesso -->
                <div v-if="isSubmitted" class="p-6 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-950 space-y-4" role="alert">
                  <div class="flex items-center gap-3">
                    <CheckCircle2 :size="28" class="text-emerald-600 shrink-0" />
                    <div>
                      <h4 class="text-lg font-bold text-emerald-950">Obrigado pela tua disponibilidade, {{ form.fullName }}!</h4>
                      <p class="text-sm text-emerald-800 mt-1">
                        Recebemos a tua inscrição. Iremos contactar-te através de <strong>{{ form.phone }}</strong> para combinar a primeira reunião com a equipa paroquial.
                      </p>
                    </div>
                  </div>
                  <Button type="button" variant="outline" class="border-emerald-300 text-emerald-900 hover:bg-emerald-100" @click="resetForm">
                    <span>Submeter outra inscrição</span>
                    <ArrowRight :size="14" />
                  </Button>
                </div>

                <!-- Formulário Ativo -->
                <form v-else class="space-y-5" @submit.prevent="handleSubmit">
                  <div v-if="errorMessage" class="p-3.5 rounded-md bg-red-50 border border-red-200 text-red-800 text-xs font-semibold" role="alert">
                    {{ errorMessage }}
                  </div>

                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div class="space-y-1.5 sm:col-span-2">
                      <label for="fullName" class="text-xs font-bold text-slate-900 uppercase tracking-wide">
                        Nome Completo <span class="text-red-500">*</span>
                      </label>
                      <input
                        id="fullName"
                        v-model="form.fullName"
                        type="text"
                        required
                        class="w-full h-10 px-3 rounded-md border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-600 focus:border-transparent transition-all"
                        placeholder="Ex.: Maria Francisca Soares"
                      />
                    </div>

                    <div class="space-y-1.5">
                      <label for="age" class="text-xs font-bold text-slate-900 uppercase tracking-wide">
                        Idade <span class="text-red-500">*</span>
                      </label>
                      <input
                        id="age"
                        v-model="form.age"
                        type="number"
                        min="14"
                        max="35"
                        required
                        class="w-full h-10 px-3 rounded-md border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-600 focus:border-transparent transition-all"
                        placeholder="Ex.: 17"
                      />
                    </div>

                    <div class="space-y-1.5">
                      <label for="phone" class="text-xs font-bold text-slate-900 uppercase tracking-wide">
                        Telemóvel <span class="text-red-500">*</span>
                      </label>
                      <input
                        id="phone"
                        v-model="form.phone"
                        type="tel"
                        required
                        class="w-full h-10 px-3 rounded-md border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-600 focus:border-transparent transition-all"
                        placeholder="912 345 678"
                      />
                    </div>

                    <div class="space-y-1.5 sm:col-span-2">
                      <label for="email" class="text-xs font-bold text-slate-900 uppercase tracking-wide">
                        Email
                      </label>
                      <input
                        id="email"
                        v-model="form.email"
                        type="email"
                        class="w-full h-10 px-3 rounded-md border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-600 focus:border-transparent transition-all"
                        placeholder="teu.email@exemplo.pt"
                      />
                    </div>
                  </div>

                  <!-- Interesses -->
                  <div class="space-y-2 pt-2">
                    <label class="text-xs font-bold text-slate-900 uppercase tracking-wide block">
                      Em que áreas gostarias mais de colaborar?
                    </label>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <label class="flex items-center gap-2.5 p-2.5 rounded-md border border-slate-200 hover:bg-slate-50 cursor-pointer text-xs font-semibold text-slate-800">
                        <input
                          type="checkbox"
                          value="conversa"
                          :checked="form.interests.includes('conversa')"
                          class="rounded text-violet-900 focus:ring-violet-600"
                          @change="toggleInterest('conversa')"
                        />
                        <span>Conversa e escuta com afeto</span>
                      </label>

                      <label class="flex items-center gap-2.5 p-2.5 rounded-md border border-slate-200 hover:bg-slate-50 cursor-pointer text-xs font-semibold text-slate-800">
                        <input
                          type="checkbox"
                          value="digital"
                          :checked="form.interests.includes('digital')"
                          class="rounded text-violet-900 focus:ring-violet-600"
                          @change="toggleInterest('digital')"
                        />
                        <span>Apoio simples no telemóvel</span>
                      </label>

                      <label class="flex items-center gap-2.5 p-2.5 rounded-md border border-slate-200 hover:bg-slate-50 cursor-pointer text-xs font-semibold text-slate-800">
                        <input
                          type="checkbox"
                          value="passeios"
                          :checked="form.interests.includes('passeios')"
                          class="rounded text-violet-900 focus:ring-violet-600"
                          @change="toggleInterest('passeios')"
                        />
                        <span>Pequenos passeios na freguesia</span>
                      </label>

                      <label class="flex items-center gap-2.5 p-2.5 rounded-md border border-slate-200 hover:bg-slate-50 cursor-pointer text-xs font-semibold text-slate-800">
                        <input
                          type="checkbox"
                          value="encontros"
                          :checked="form.interests.includes('encontros')"
                          class="rounded text-violet-900 focus:ring-violet-600"
                          @change="toggleInterest('encontros')"
                        />
                        <span>Organização de lanches comunitários</span>
                      </label>
                    </div>
                  </div>

                  <!-- Notas / Mensagem -->
                  <div class="space-y-1.5 pt-1">
                    <label for="notes" class="text-xs font-bold text-slate-900 uppercase tracking-wide">
                      Tens alguma mensagem ou nota que queiras partilhar? (Opcional)
                    </label>
                    <textarea
                      id="notes"
                      v-model="form.notes"
                      rows="2"
                      class="w-full p-3 rounded-md border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-600 focus:border-transparent transition-all"
                      placeholder="Ex.: Tenho um amigo que também quer vir comigo na dupla..."
                    ></textarea>
                  </div>

                  <!-- Botão de Submissão -->
                  <div class="pt-2">
                    <Button
                      type="submit"
                      size="lg"
                      :disabled="isSubmitting"
                      class="w-full bg-violet-900 hover:bg-violet-950 text-white font-bold inline-flex items-center justify-center gap-2"
                    >
                      <span v-if="!isSubmitting" class="text-white">Enviar Inscrição de Voluntário</span>
                      <span v-else class="text-white">A processar inscrição...</span>
                      <Send :size="16" class="text-white" />
                    </Button>
                    <p class="text-center text-2xs text-slate-500 mt-2">
                      Os teus dados são estritamente confidenciais e utilizados apenas pela equipa paroquial do EntreNós.
                    </p>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>

        </div>
      </div>
    </section>

  </div>
</template>
