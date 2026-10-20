import { ref } from 'vue'

export const isPageLoading = ref(false)
export const targetPageTitle = ref('Página')
export const loadingProgress = ref(0)
export const liveAnnouncement = ref('')

export function announceToScreenReader(message: string) {
  liveAnnouncement.value = ''
  setTimeout(() => {
    liveAnnouncement.value = message
  }, 50)
}

let progressAnimationFrame: number | null = null

export function startPageTransition(title: string, durationMs = 700): Promise<void> {
  targetPageTitle.value = title
  isPageLoading.value = true
  loadingProgress.value = 15
  announceToScreenReader(`A mudar para a página: ${title}. Aguarde um momento.`)

  if (progressAnimationFrame) {
    cancelAnimationFrame(progressAnimationFrame)
    progressAnimationFrame = null
  }

  const startTime = performance.now()

  return new Promise((resolve) => {
    const step = (now: number) => {
      const elapsed = now - startTime
      const progressRatio = Math.min(1, elapsed / durationMs)
      // Easing suave (easeOutQuad) para um movimento fluído e orgânico
      const easedRatio = 1 - (1 - progressRatio) * (1 - progressRatio)
      const currentProgress = 15 + Math.round(easedRatio * 82) // 15% -> ~97%
      loadingProgress.value = Math.min(97, currentProgress)

      if (progressRatio < 1) {
        progressAnimationFrame = requestAnimationFrame(step)
      } else {
        loadingProgress.value = 100
        progressAnimationFrame = null
        resolve()
      }
    }

    progressAnimationFrame = requestAnimationFrame(step)
  })
}

export function finishPageTransition(title: string) {
  if (progressAnimationFrame) {
    cancelAnimationFrame(progressAnimationFrame)
    progressAnimationFrame = null
  }
  loadingProgress.value = 100
  setTimeout(() => {
    isPageLoading.value = false
    announceToScreenReader(`Página carregada: ${title}.`)
  }, 100)
}
