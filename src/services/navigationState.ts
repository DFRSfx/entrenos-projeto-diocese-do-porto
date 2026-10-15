import { ref } from 'vue'

export const isPageLoading = ref(false)
export const targetPageTitle = ref('Página')
export const loadingProgress = ref(0)
export const liveAnnouncement = ref('')

let progressInterval: ReturnType<typeof setInterval> | null = null

export function announceToScreenReader(message: string) {
  // Clear and update to ensure screen readers re-announce
  liveAnnouncement.value = ''
  setTimeout(() => {
    liveAnnouncement.value = message
  }, 50)
}

export function startPageTransition(title: string, durationMs = 1000): Promise<void> {
  targetPageTitle.value = title
  isPageLoading.value = true
  loadingProgress.value = 10
  announceToScreenReader(`A mudar para a página: ${title}. Aguarde um momento.`)

  if (progressInterval) {
    clearInterval(progressInterval)
  }

  const stepTime = 25
  const totalSteps = Math.max(1, Math.round(durationMs / stepTime))
  let currentStep = 0

  return new Promise((resolve) => {
    progressInterval = setInterval(() => {
      currentStep++
      const progress = Math.min(95, Math.round((currentStep / totalSteps) * 100))
      loadingProgress.value = progress

      if (currentStep >= totalSteps) {
        if (progressInterval) clearInterval(progressInterval)
        progressInterval = null
        loadingProgress.value = 100
        resolve()
      }
    }, stepTime)
  })
}

export function finishPageTransition(title: string) {
  loadingProgress.value = 100
  setTimeout(() => {
    isPageLoading.value = false
    announceToScreenReader(`Página carregada: ${title}.`)
  }, 80)
}
