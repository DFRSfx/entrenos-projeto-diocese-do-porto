<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, watch } from 'vue'
import { ShieldCheck, Loader2, AlertCircle } from 'lucide-vue-next'

// Chave pública de teste oficial da Cloudflare que sempre passa ("Always Passes")
// Substituível via prop ou pela variável de ambiente VITE_TURNSTILE_SITE_KEY no .env
const CLOUDFLARE_TEST_KEY = '1x00000000000000000000AA'

const props = withDefaults(
  defineProps<{
    modelValue?: string
    siteKey?: string
    action?: string
    theme?: 'light' | 'dark' | 'auto'
    size?: 'normal' | 'compact' | 'flexible'
    cData?: string
  }>(),
  {
    modelValue: '',
    siteKey: '',
    action: '',
    theme: 'light',
    size: 'normal',
    cData: ''
  }
)

const emit = defineEmits<{
  (e: 'update:modelValue', token: string): void
  (e: 'success', token: string): void
  (e: 'error', error: string): void
  (e: 'expired'): void
}>()

const containerRef = ref<HTMLDivElement | null>(null)
const widgetId = ref<string | null>(null)
const isLoading = ref(true)
const loadError = ref<string | null>(null)

const activeSiteKey = computedSiteKey()

function computedSiteKey(): string {
  if (props.siteKey && props.siteKey.trim() !== '') {
    return props.siteKey.trim()
  }
  const envKey = import.meta.env.VITE_TURNSTILE_SITE_KEY
  if (envKey && typeof envKey === 'string' && envKey.trim() !== '') {
    return envKey.trim()
  }
  return CLOUDFLARE_TEST_KEY
}

function loadTurnstileScript(): Promise<void> {
  return new Promise((resolve, reject) => {
    if (typeof window !== 'undefined' && (window as any).turnstile) {
      resolve()
      return
    }

    const SCRIPT_ID = 'cf-turnstile-script'
    const existing = document.getElementById(SCRIPT_ID) as HTMLScriptElement | null

    if (existing) {
      const checkInterval = setInterval(() => {
        if ((window as any).turnstile) {
          clearInterval(checkInterval)
          resolve()
        }
      }, 50)
      setTimeout(() => {
        clearInterval(checkInterval)
        if ((window as any).turnstile) resolve()
        else reject(new Error('Timeout a carregar Cloudflare Turnstile'))
      }, 6000)
      return
    }

    const script = document.createElement('script')
    script.id = SCRIPT_ID
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
    script.async = true
    script.defer = true
    script.onload = () => {
      const checkInterval = setInterval(() => {
        if ((window as any).turnstile) {
          clearInterval(checkInterval)
          resolve()
        }
      }, 30)
      setTimeout(() => {
        clearInterval(checkInterval)
        if ((window as any).turnstile) resolve()
        else reject(new Error('Turnstile API não inicializou'))
      }, 4000)
    }
    script.onerror = () => {
      reject(new Error('Falha ao carregar script do Cloudflare Turnstile'))
    }
    document.head.appendChild(script)
  })
}

function renderWidget() {
  if (!containerRef.value || !(window as any).turnstile) return

  if (widgetId.value) {
    try {
      ;(window as any).turnstile.remove(widgetId.value)
    } catch {
      // Ignorar se já tiver sido limpo
    }
    widgetId.value = null
  }

  try {
    widgetId.value = (window as any).turnstile.render(containerRef.value, {
      sitekey: activeSiteKey,
      theme: props.theme,
      size: props.size,
      action: props.action || undefined,
      cData: props.cData || undefined,
      callback: (token: string) => {
        isLoading.value = false
        loadError.value = null
        emit('update:modelValue', token)
        emit('success', token)
      },
      'error-callback': (code: string) => {
        isLoading.value = false
        loadError.value = 'Não foi possível validar a verificação anti-bot. Tente novamente.'
        emit('update:modelValue', '')
        emit('error', code)
      },
      'expired-callback': () => {
        emit('update:modelValue', '')
        emit('expired')
      }
    })
    isLoading.value = false
  } catch (err: any) {
    isLoading.value = false
    loadError.value = 'Erro ao inicializar verificação de segurança.'
  }
}

function reset() {
  if (widgetId.value && (window as any).turnstile) {
    try {
      ;(window as any).turnstile.reset(widgetId.value)
    } catch {
      renderWidget()
    }
  }
  emit('update:modelValue', '')
}

defineExpose({
  reset
})

onMounted(async () => {
  try {
    isLoading.value = true
    loadError.value = null
    await loadTurnstileScript()
    renderWidget()
  } catch (err: any) {
    isLoading.value = false
    loadError.value = err?.message || 'Falha ao carregar verificação de segurança'
  }
})

onBeforeUnmount(() => {
  if (widgetId.value && (window as any).turnstile) {
    try {
      ;(window as any).turnstile.remove(widgetId.value)
    } catch {
      // Silencioso na destruição
    }
  }
})

watch(() => props.theme, () => {
  renderWidget()
})
</script>

<template>
  <div class="turnstile-wrapper w-full">
    <div
      ref="containerRef"
      class="turnstile-container min-h-[66px] flex items-center justify-start overflow-hidden"
    ></div>

    <!-- Feedback enquanto o script carrega -->
    <div
      v-if="isLoading"
      class="flex items-center gap-2 text-xs text-slate-500 py-2.5 px-3 rounded-md bg-slate-50 border border-slate-200 animate-pulse"
      role="status"
    >
      <Loader2 :size="14" class="animate-spin text-violet-700" />
      <span>A carregar verificação de segurança Cloudflare...</span>
    </div>

    <!-- Feedback de erro caso haja bloqueador agressivo ou falha de rede -->
    <div
      v-if="loadError"
      class="mt-2 flex items-center justify-between gap-2 p-2.5 rounded-md bg-rose-50 border border-rose-200 text-rose-800 text-xs"
    >
      <div class="flex items-center gap-2">
        <AlertCircle :size="15" class="shrink-0 text-rose-600" />
        <span>{{ loadError }}</span>
      </div>
      <button
        type="button"
        class="text-xs font-semibold text-rose-700 hover:text-rose-900 underline ml-2"
        @click="renderWidget"
      >
        Tentar novamente
      </button>
    </div>

    <!-- Indicador discreto de proteção de privacidade -->
    <div class="mt-1 flex items-center gap-1.5 text-2xs text-slate-500">
      <ShieldCheck :size="12" class="text-emerald-700 shrink-0" />
      <span>Protegido por Cloudflare Turnstile · Sem rastreio nem puzzles intrusivos</span>
    </div>
  </div>
</template>

<style scoped>
.turnstile-wrapper {
  max-width: 100%;
}
.turnstile-container :deep(iframe) {
  max-width: 100% !important;
}
</style>
