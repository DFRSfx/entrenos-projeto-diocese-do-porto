<script setup lang="ts">
import { ref } from 'vue'
import {
  PhoneCall,
  Church,
  Heart,
  CheckCircle2,
  Users,
  Send,
  ArrowRight,
  ShieldCheck,
  Mail,
  MapPin
} from 'lucide-vue-next'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'

const form = ref({
  name: '',
  phone: '',
  parish: 'Sermonde (Vila Nova de Gaia)',
  type: 'familiar',
  helpTypes: ['conversa', 'digital'],
  notes: ''
})

const isSubmitted = ref(false)
const isSubmitting = ref(false)
const errorMessage = ref('')

const toggleHelpType = (val: string) => {
  const idx = form.value.helpTypes.indexOf(val)
  if (idx > -1) {
    form.value.helpTypes.splice(idx, 1)
  } else {
    form.value.helpTypes.push(val)
  }
}

const handleSubmit = () => {
  errorMessage.value = ''
  if (!form.value.name || !form.value.phone) {
    errorMessage.value = 'Por favor, preencha o seu nome e um número de contacto.'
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
    name: '',
    phone: '',
    parish: 'Sermonde (Vila Nova de Gaia)',
    type: 'familiar',
    helpTypes: ['conversa', 'digital'],
    notes: ''
  }
  isSubmitted.value = false
}
</script>

<template>
  <div class="bg-white min-h-screen">
    
    <!-- Hero com Formato de Balcão Comunitário de Acolhimento -->
    <header class="py-14 md:py-20 bg-slate-50 border-b border-slate-200">
      <div class="content-wrap">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          <!-- Coluna Esquerda: Mensagem de Acolhimento e Ação -->
          <div class="lg:col-span-7 space-y-6">
            <div class="space-y-3">
              <div class="flex items-center gap-2 flex-wrap">
                <Badge variant="brand">Apoio Comunitário Gratuito</Badge>
                <Badge variant="outline">Paróquia de Sermonde</Badge>
              </div>
              
              <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Estamos aqui para acompanhar quem mais precisa.
              </h1>
              
              <p class="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                Seja para si próprio ou para um familiar ou vizinho sénior em Sermonde: ninguém deve viver no silêncio da solidão. O <strong class="text-slate-900 font-semibold">EntreNós</strong> oferece visitas amigas, escuta com carinho e ajuda simples no telemóvel.
              </p>
            </div>

            <div class="flex flex-wrap items-center gap-3 pt-2">
              <Button as="a" href="#formulario" size="lg" class="bg-violet-900 hover:bg-violet-950 text-white font-semibold inline-flex items-center gap-2">
                <span class="text-white">Pedir Apoio Online</span>
                <ArrowRight :size="16" class="text-white" />
              </Button>
              <Button as="a" href="#canais" variant="outline" size="lg" class="text-slate-700 font-semibold">
                <span>Contactos Presenciais</span>
              </Button>
            </div>
          </div>

          <!-- Coluna Direita: Balcão Paroquial Imediato em Shadcn Card -->
          <div class="lg:col-span-5">
            <Card class="border-slate-300 shadow-sm bg-white">
              <CardHeader class="p-6 pb-4">
                <div class="flex items-center justify-between">
                  <CardTitle class="text-lg font-bold text-slate-900">
                    Atendimento Paroquial
                  </CardTitle>
                  <Badge variant="success" class="text-2xs font-semibold">100% Gratuito</Badge>
                </div>
                <CardDescription class="text-xs text-slate-500 mt-1">
                  Canais diretos na freguesia sem intermediários.
                </CardDescription>
              </CardHeader>
              <Separator />
              <CardContent class="p-6 py-4 space-y-3.5">
                <div class="flex items-start gap-3">
                  <div class="p-2 rounded-md bg-violet-50 text-violet-900 shrink-0 border border-violet-100">
                    <Church :size="17" />
                  </div>
                  <div>
                    <h4 class="text-sm font-bold text-slate-900">Presencialmente na Igreja</h4>
                    <p class="text-xs text-slate-600">No cartório paroquial ou após as missas de sábado e domingo em Sermonde.</p>
                  </div>
                </div>

                <div class="flex items-start gap-3">
                  <div class="p-2 rounded-md bg-violet-50 text-violet-900 shrink-0 border border-violet-100">
                    <Mail :size="17" />
                  </div>
                  <div>
                    <h4 class="text-sm font-bold text-slate-900">Email da Coordenação</h4>
                    <p class="text-xs font-mono text-slate-700">jovens.sermonde@gmail.com</p>
                  </div>
                </div>

                <div class="flex items-start gap-3">
                  <div class="p-2 rounded-md bg-violet-50 text-violet-900 shrink-0 border border-violet-100">
                    <ShieldCheck :size="17" />
                  </div>
                  <div>
                    <h4 class="text-sm font-bold text-slate-900">Sigilo Absoluto</h4>
                    <p class="text-xs text-slate-600">Total discrição e respeito pela privacidade de cada família.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

        </div>
      </div>
    </header>

    <!-- Secção Canais de Proximidade (Shadcn Cards) -->
    <section id="canais" class="py-16 bg-white border-b border-slate-200">
      <div class="content-wrap space-y-10">
        <div class="max-w-2xl">
          <Badge variant="outline" class="mb-2">Canais de Proximidade</Badge>
          <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Prefere falar connosco pessoalmente ou por telefone?
          </h2>
          <p class="text-sm sm:text-base text-slate-600 mt-2">
            Sabemos que nem todos os mais velhos usam a internet. Por isso, a nossa presença está enraizada nos locais habituais da freguesia.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card class="border-slate-200 bg-white hover:border-slate-300 transition-all">
            <CardHeader class="p-6 pb-2">
              <div class="p-2.5 rounded-lg bg-violet-50 text-violet-900 border border-violet-100 w-max mb-3">
                <Church :size="20" />
              </div>
              <CardTitle class="text-base font-bold text-slate-900">Na Igreja de Sermonde</CardTitle>
            </CardHeader>
            <CardContent class="p-6 pt-2">
              <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Pode falar diretamente com o pároco ou com os jovens voluntários após a celebração das missas de fim de semana ou no cartório paroquial.
              </p>
            </CardContent>
          </Card>

          <Card class="border-slate-200 bg-white hover:border-slate-300 transition-all">
            <CardHeader class="p-6 pb-2">
              <div class="p-2.5 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-100 w-max mb-3">
                <PhoneCall :size="20" />
              </div>
              <CardTitle class="text-base font-bold text-slate-900">Contacto Telefónico Direto</CardTitle>
            </CardHeader>
            <CardContent class="p-6 pt-2">
              <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Contacte a linha da Paróquia de Sermonde ou deixe o seu número no formulário abaixo. Teremos todo o gosto em ligar para conversar com calma.
              </p>
            </CardContent>
          </Card>

          <Card class="border-slate-200 bg-white hover:border-slate-300 transition-all">
            <CardHeader class="p-6 pb-2">
              <div class="p-2.5 rounded-lg bg-rose-50 text-rose-800 border border-rose-100 w-max mb-3">
                <Heart :size="20" />
              </div>
              <CardTitle class="text-base font-bold text-slate-900">Sinalização por Vizinho</CardTitle>
            </CardHeader>
            <CardContent class="p-6 pt-2">
              <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Se conhece uma pessoa idosa em Sermonde com poucos contactos familiares, pode sinalizar a situação com total discrição e carinho.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>

    <!-- Secção Formulário de Pedido em Shadcn Card -->
    <section id="formulario" class="py-16 md:py-20 bg-slate-50">
      <div class="content-wrap max-w-3xl">
        <Card class="border-slate-300 shadow-md bg-white">
          <CardHeader class="p-6 sm:p-8 pb-4">
            <div class="flex items-center justify-between">
              <CardTitle class="text-xl sm:text-2xl font-extrabold text-slate-900">
                Pedir Apoio ou Sinalizar Idoso
              </CardTitle>
              <Badge variant="brand">Sem Custos</Badge>
            </div>
            <CardDescription class="text-sm text-slate-600 mt-1">
              Preencha os campos abaixo. A equipa paroquial entrará em contacto para uma breve conversa prévia sem qualquer compromisso.
            </CardDescription>
          </CardHeader>

          <Separator />

          <CardContent class="p-6 sm:p-8 pt-6">
            <!-- Mensagem de Sucesso -->
            <div v-if="isSubmitted" class="p-6 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-950 space-y-4" role="alert">
              <div class="flex items-center gap-3">
                <CheckCircle2 :size="28" class="text-emerald-600 shrink-0" />
                <div>
                  <h4 class="text-lg font-bold text-emerald-950">Pedido recebido com sucesso, {{ form.name }}!</h4>
                  <p class="text-sm text-emerald-800 mt-1">
                    A equipa do EntreNós e da Paróquia de Sermonde entrará em contacto através do número <strong>{{ form.phone }}</strong> no prazo máximo de 48 horas.
                  </p>
                </div>
              </div>
              <Button type="button" variant="outline" class="border-emerald-300 text-emerald-900 hover:bg-emerald-100" @click="resetForm">
                <span>Submeter outro pedido</span>
                <ArrowRight :size="14" />
              </Button>
            </div>

            <!-- Formulário Ativo -->
            <form v-else class="space-y-5" @submit.prevent="handleSubmit">
              <div v-if="errorMessage" class="p-3.5 rounded-md bg-red-50 border border-red-200 text-red-800 text-xs font-semibold" role="alert">
                {{ errorMessage }}
              </div>

              <!-- Tipo de Solicitante -->
              <div class="space-y-1.5">
                <label class="text-xs font-bold text-slate-900 uppercase tracking-wide block">
                  Quem está a submeter este pedido?
                </label>
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <label class="flex items-center gap-2 p-2.5 rounded-md border border-slate-200 hover:bg-slate-50 cursor-pointer text-xs font-semibold text-slate-800">
                    <input type="radio" v-model="form.type" value="proprio" class="text-violet-900 focus:ring-violet-600" />
                    <span>O próprio idoso</span>
                  </label>
                  <label class="flex items-center gap-2 p-2.5 rounded-md border border-slate-200 hover:bg-slate-50 cursor-pointer text-xs font-semibold text-slate-800">
                    <input type="radio" v-model="form.type" value="familiar" class="text-violet-900 focus:ring-violet-600" />
                    <span>Familiar / Cuidador</span>
                  </label>
                  <label class="flex items-center gap-2 p-2.5 rounded-md border border-slate-200 hover:bg-slate-50 cursor-pointer text-xs font-semibold text-slate-800">
                    <input type="radio" v-model="form.type" value="vizinho" class="text-violet-900 focus:ring-violet-600" />
                    <span>Vizinho ou Amigo</span>
                  </label>
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div class="space-y-1.5">
                  <label for="name" class="text-xs font-bold text-slate-900 uppercase tracking-wide">
                    O seu Nome <span class="text-red-500">*</span>
                  </label>
                  <input
                    id="name"
                    v-model="form.name"
                    type="text"
                    required
                    class="w-full h-10 px-3 rounded-md border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-600 focus:border-transparent transition-all"
                    placeholder="Ex.: António Moreira"
                  />
                </div>

                <div class="space-y-1.5">
                  <label for="phone" class="text-xs font-bold text-slate-900 uppercase tracking-wide">
                    Número de Contacto <span class="text-red-500">*</span>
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
              </div>

              <!-- Tipo de Apoio Pretendido -->
              <div class="space-y-2 pt-1">
                <label class="text-xs font-bold text-slate-900 uppercase tracking-wide block">
                  Tipo de apoio pretendido:
                </label>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <label class="flex items-center gap-2.5 p-2.5 rounded-md border border-slate-200 hover:bg-slate-50 cursor-pointer text-xs font-semibold text-slate-800">
                    <input
                      type="checkbox"
                      value="conversa"
                      :checked="form.helpTypes.includes('conversa')"
                      class="rounded text-violet-900 focus:ring-violet-600"
                      @change="toggleHelpType('conversa')"
                    />
                    <span>Companhia e conversa regular</span>
                  </label>

                  <label class="flex items-center gap-2.5 p-2.5 rounded-md border border-slate-200 hover:bg-slate-50 cursor-pointer text-xs font-semibold text-slate-800">
                    <input
                      type="checkbox"
                      value="digital"
                      :checked="form.helpTypes.includes('digital')"
                      class="rounded text-violet-900 focus:ring-violet-600"
                      @change="toggleHelpType('digital')"
                    />
                    <span>Apoio simples no telemóvel</span>
                  </label>

                  <label class="flex items-center gap-2.5 p-2.5 rounded-md border border-slate-200 hover:bg-slate-50 cursor-pointer text-xs font-semibold text-slate-800">
                    <input
                      type="checkbox"
                      value="passeios"
                      :checked="form.helpTypes.includes('passeios')"
                      class="rounded text-violet-900 focus:ring-violet-600"
                      @change="toggleHelpType('passeios')"
                    />
                    <span>Pequenos passeios na paróquia</span>
                  </label>

                  <label class="flex items-center gap-2.5 p-2.5 rounded-md border border-slate-200 hover:bg-slate-50 cursor-pointer text-xs font-semibold text-slate-800">
                    <input
                      type="checkbox"
                      value="outro"
                      :checked="form.helpTypes.includes('outro')"
                      class="rounded text-violet-900 focus:ring-violet-600"
                      @change="toggleHelpType('outro')"
                    />
                    <span>Outro apoio / Dúvida geral</span>
                  </label>
                </div>
              </div>

              <!-- Mensagem / Observações -->
              <div class="space-y-1.5 pt-1">
                <label for="notes" class="text-xs font-bold text-slate-900 uppercase tracking-wide">
                  Detalhes adicionais ou localização em Sermonde (Opcional)
                </label>
                <textarea
                  id="notes"
                  v-model="form.notes"
                  rows="2"
                  class="w-full p-3 rounded-md border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-600 focus:border-transparent transition-all"
                  placeholder="Ex.: Rua próxima da Igreja; gostava de aprender a falar com os netos no WhatsApp..."
                ></textarea>
              </div>

              <!-- Botão Submeter -->
              <div class="pt-2">
                <Button
                  type="submit"
                  size="lg"
                  :disabled="isSubmitting"
                  class="w-full bg-violet-900 hover:bg-violet-950 text-white font-bold inline-flex items-center justify-center gap-2"
                >
                  <span v-if="!isSubmitting" class="text-white">Enviar Pedido de Apoio</span>
                  <span v-else class="text-white">A enviar pedido...</span>
                  <Send :size="16" class="text-white" />
                </Button>
                <p class="text-center text-2xs text-slate-500 mt-2">
                  Total sigilo. Os seus contactos serão utilizados apenas pela equipa paroquial para agendar a visita.
                </p>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>

  </div>
</template>
