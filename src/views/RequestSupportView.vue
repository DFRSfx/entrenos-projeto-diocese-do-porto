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
import TurnstileWidget from '@/components/TurnstileWidget.vue'
import { sendEmailNotification } from '@/services/emailService'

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
const turnstileToken = ref('')
const turnstileRef = ref<InstanceType<typeof TurnstileWidget> | null>(null)

const toggleHelpType = (val: string) => {
  const idx = form.value.helpTypes.indexOf(val)
  if (idx > -1) {
    form.value.helpTypes.splice(idx, 1)
  } else {
    form.value.helpTypes.push(val)
  }
}

const handleSubmit = async () => {
  errorMessage.value = ''
  if (!form.value.name || !form.value.phone) {
    errorMessage.value = 'Por favor, preencha o seu nome e um número de contacto.'
    return
  }

  if (!turnstileToken.value) {
    errorMessage.value = 'Por favor, aguarde a conclusão da verificação de segurança anti-bot.'
    return
  }

  isSubmitting.value = true
  try {
    const result = await sendEmailNotification({
      type: 'request_support',
      turnstileToken: turnstileToken.value,
      data: {
        name: form.value.name,
        phone: form.value.phone,
        parish: form.value.parish,
        type: form.value.type,
        helpTypes: [...form.value.helpTypes],
        notes: form.value.notes
      }
    })

    if (!result.success) {
      errorMessage.value = result.message
      return
    }

    isSubmitted.value = true
  } catch (err: any) {
    errorMessage.value = err?.message || 'Ocorreu um erro ao submeter o pedido.'
  } finally {
    isSubmitting.value = false
  }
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
  turnstileToken.value = ''
  turnstileRef.value?.reset()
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
                <Badge variant="outline">Paróquia de Sermonde (São Pedro)</Badge>
              </div>
              
              <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Estamos aqui para acompanhar quem mais precisa.
              </h1>
              
              <p class="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                Seja para si próprio ou para sinalizar uma pessoa idosa em Sermonde: como refere o projeto, <em>«nenhuma pessoa deve sentir que está sozinha na sua própria comunidade»</em>. Pedidos podem ser realizados online, por telefone ou presencialmente.
              </p>
            </div>

            <div class="flex flex-wrap items-center gap-3 pt-2">
              <Button as="a" href="#formulario" size="lg" class="bg-violet-900 hover:bg-violet-950 text-white font-semibold inline-flex items-center gap-2">
                <span class="text-white">Pedir Apoio Online</span>
                <ArrowRight :size="16" class="text-white" />
              </Button>
              <Button as="a" href="#canais" variant="outline" size="lg" class="text-slate-700 font-semibold">
                <span>Canais Presenciais</span>
              </Button>
            </div>
          </div>

          <!-- Coluna Direita: Balcão Paroquial Imediato em Shadcn Card -->
          <div class="lg:col-span-5">
            <Card class="border-slate-300 shadow-sm bg-white">
              <CardHeader class="p-6 pb-4">
                <div class="flex items-center justify-between">
                  <CardTitle class="text-lg font-bold text-slate-900">
                    Acolhimento na Freguesia
                  </CardTitle>
                  <Badge variant="success" class="text-2xs font-semibold">100% Gratuito</Badge>
                </div>
                <CardDescription class="text-xs text-slate-500 mt-1">
                  Canais de proximidade em Sermonde (Secção 3 do PDF).
                </CardDescription>
              </CardHeader>
              <Separator />
              <CardContent class="p-6 py-4 space-y-3.5">
                <div class="flex items-start gap-3">
                  <div class="p-2 rounded-md bg-violet-50 text-violet-900 shrink-0 border border-violet-100">
                    <Church :size="17" />
                  </div>
                  <div>
                    <h4 class="text-sm font-bold text-slate-900">Presencialmente na Paróquia</h4>
                    <p class="text-xs text-slate-600">Junto da Paróquia de Sermonde ou através das entidades parceiras locais.</p>
                  </div>
                </div>

                <div class="flex items-start gap-3">
                  <div class="p-2 rounded-md bg-violet-50 text-violet-900 shrink-0 border border-violet-100">
                    <Mail :size="17" />
                  </div>
                  <div>
                    <h4 class="text-sm font-bold text-slate-900">Email Oficial de Contacto</h4>
                    <p class="text-xs font-mono text-slate-700">paroquia@sermonde.pt</p>
                  </div>
                </div>

                <div class="flex items-start gap-3">
                  <div class="p-2 rounded-md bg-violet-50 text-violet-900 shrink-0 border border-violet-100">
                    <ShieldCheck :size="17" />
                  </div>
                  <div>
                    <h4 class="text-sm font-bold text-slate-900">Validação e Salvaguarda</h4>
                    <p class="text-xs text-slate-600">Cada idoso é integrado através da instituição ou adulto de referência (Secção 6 do PDF).</p>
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
          <Badge variant="outline" class="mb-2">Formas de Solicitação (Secção 3 do PDF)</Badge>
          <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Pedidos online, por telefone ou presencialmente
          </h2>
          <p class="text-sm sm:text-base text-slate-600 mt-2">
            As pessoas que não utilizem internet poderão continuar a pedir apoio por telefone ou presencialmente, através das entidades envolvidas.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card class="border-slate-200 bg-white hover:border-slate-300 transition-all">
            <CardHeader class="p-6 pb-2">
              <div class="p-2.5 rounded-lg bg-violet-50 text-violet-900 border border-violet-100 w-max mb-3">
                <Church :size="20" />
              </div>
              <CardTitle class="text-base font-bold text-slate-900">Presencialmente</CardTitle>
            </CardHeader>
            <CardContent class="p-6 pt-2">
              <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Diretamente junto da Paróquia de Sermonde (São Pedro) ou através da instituição e entidade parceira local.
              </p>
            </CardContent>
          </Card>

          <Card class="border-slate-200 bg-white hover:border-slate-300 transition-all">
            <CardHeader class="p-6 pb-2">
              <div class="p-2.5 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-100 w-max mb-3">
                <PhoneCall :size="20" />
              </div>
              <CardTitle class="text-base font-bold text-slate-900">Por Contacto Telefónico</CardTitle>
            </CardHeader>
            <CardContent class="p-6 pt-2">
              <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Contacto através dos canais da paróquia ou dos responsáveis locais do projeto para acompanhamento personalizado.
              </p>
            </CardContent>
          </Card>

          <Card class="border-slate-200 bg-white hover:border-slate-300 transition-all">
            <CardHeader class="p-6 pb-2">
              <div class="p-2.5 rounded-lg bg-sky-50 text-sky-800 border border-sky-100 w-max mb-3">
                <Send :size="20" />
              </div>
              <CardTitle class="text-base font-bold text-slate-900">Online pelo Formulário</CardTitle>
            </CardHeader>
            <CardContent class="p-6 pt-2">
              <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Preenchimento simples e seguro da ficha abaixo. O pedido é enviado diretamente para paroquia@sermonde.pt.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>

    <!-- Formulário de Sinalização e Apoio -->
    <section id="formulario" class="py-16 md:py-24 bg-slate-50">
      <div class="content-wrap">
        <div class="max-w-2xl mx-auto">
          <Card class="border-slate-300 shadow-md bg-white">
            <CardHeader class="p-6 sm:p-8 pb-4">
              <div class="flex items-center justify-between">
                <CardTitle class="text-xl sm:text-2xl font-extrabold text-slate-900">
                  Formulário de Pedido de Apoio
                </CardTitle>
                <Badge variant="brand">Sermonde</Badge>
              </div>
              <CardDescription class="text-sm text-slate-600 mt-1">
                Indique os dados de contacto. A equipa entrará em contacto para validar o pedido e orientar os passos seguintes.
              </CardDescription>
            </CardHeader>

            <Separator />

            <CardContent class="p-6 sm:p-8 pt-6">
              <!-- Mensagem de Sucesso -->
              <div v-if="isSubmitted" class="p-6 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-950 space-y-4" role="alert">
                <div class="flex items-center gap-3">
                  <CheckCircle2 :size="28" class="text-emerald-600 shrink-0" />
                  <div>
                    <h4 class="text-lg font-bold text-emerald-950">Pedido registado com sucesso!</h4>
                    <p class="text-sm text-emerald-800 mt-1">
                      O seu pedido foi recebido pela <strong>Paróquia de Sermonde</strong> (paroquia@sermonde.pt). Entraremos em contacto brevemente através do número <strong>{{ form.phone }}</strong>.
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

                <div class="space-y-1.5">
                  <label for="name" class="text-xs font-bold text-slate-900 uppercase tracking-wide">
                    Nome de Contacto <span class="text-red-500">*</span>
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

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div class="space-y-1.5">
                    <label for="phone" class="text-xs font-bold text-slate-900 uppercase tracking-wide">
                      Telefone / Telemóvel <span class="text-red-500">*</span>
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

                  <div class="space-y-1.5">
                    <label for="type" class="text-xs font-bold text-slate-900 uppercase tracking-wide">
                      Quem está a pedir o apoio?
                    </label>
                    <select
                      id="type"
                      v-model="form.type"
                      class="w-full h-10 px-3 rounded-md border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-600 focus:border-transparent transition-all"
                    >
                      <option value="proprio">O próprio idoso</option>
                      <option value="familiar">Familiar ou vizinho de Sermonde</option>
                      <option value="instituicao">Instituição ou entidade parceira</option>
                    </select>
                  </div>
                </div>

                <!-- Tipo de Apoio Pretendido -->
                <div class="space-y-2 pt-2">
                  <label class="text-xs font-bold text-slate-900 uppercase tracking-wide block">
                    Tipo de Apoio Pretendido (Secção 3 do PDF)
                  </label>
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      class="flex items-center gap-2 p-2.5 rounded-md border text-left text-xs transition-colors"
                      :class="form.helpTypes.includes('conversa') ? 'border-violet-600 bg-violet-50 text-violet-950 font-semibold' : 'border-slate-200 text-slate-700 hover:bg-slate-50'"
                      @click="toggleHelpType('conversa')"
                    >
                      <CheckCircle2 v-if="form.helpTypes.includes('conversa')" :size="14" class="text-violet-700 shrink-0" />
                      <span v-else class="w-3.5 shrink-0"></span>
                      <span>Apoio Humano (Visitas, conversa, companhia)</span>
                    </button>

                    <button
                      type="button"
                      class="flex items-center gap-2 p-2.5 rounded-md border text-left text-xs transition-colors"
                      :class="form.helpTypes.includes('digital') ? 'border-violet-600 bg-violet-50 text-violet-950 font-semibold' : 'border-slate-200 text-slate-700 hover:bg-slate-50'"
                      @click="toggleHelpType('digital')"
                    >
                      <CheckCircle2 v-if="form.helpTypes.includes('digital')" :size="14" class="text-violet-700 shrink-0" />
                      <span v-else class="w-3.5 shrink-0"></span>
                      <span>Apoio Digital (Telemóvel, chamadas, serviços)</span>
                    </button>
                  </div>
                </div>

                <!-- Observações -->
                <div class="space-y-1.5">
                  <label for="notes" class="text-xs font-bold text-slate-900 uppercase tracking-wide">
                    Notas ou Localização em Sermonde (Opcional)
                  </label>
                  <textarea
                    id="notes"
                    v-model="form.notes"
                    rows="3"
                    class="w-full p-3 rounded-md border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-600 focus:border-transparent transition-all resize-none"
                    placeholder="Indique a rua, horários preferenciais ou alguma necessidade específica..."
                  ></textarea>
                </div>

                <!-- Widget Cloudflare Turnstile -->
                <div class="pt-2">
                  <TurnstileWidget
                    ref="turnstileRef"
                    v-model="turnstileToken"
                  />
                </div>

                <!-- Botão de Envio -->
                <Button
                  type="submit"
                  size="lg"
                  :disabled="isSubmitting"
                  class="w-full bg-violet-900 hover:bg-violet-950 text-white font-bold inline-flex items-center justify-center gap-2 mt-2"
                >
                  <span v-if="isSubmitting">A enviar para a Paróquia de Sermonde...</span>
                  <span v-else>Submeter Pedido de Apoio</span>
                  <Send :size="16" />
                </Button>
                
                <p class="text-2xs text-slate-500 text-center">
                  Os dados recolhidos serão tratados com rigorosa discrição e destinam-se unicamente ao acompanhamento pelo projeto EntreNós em Sermonde.
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>

  </div>
</template>
