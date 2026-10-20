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
let fallbackTimeout: ReturnType<typeof setTimeout> | null = null

export function startPageTransition(title: string, durationMs = 500): Promise<void> {
  targetPageTitle.value = title
  isPageLoading.value = true
  loadingProgress.value = 20
  announceToScreenReader(`A mudar para a página: ${title}. Aguarde um momento.`)

  if (progressAnimationFrame) {
    cancelAnimationFrame(progressAnimationFrame)
    progressAnimationFrame = null
  }
  if (fallbackTimeout) {
    clearTimeout(fallbackTimeout)
    fallbackTimeout = null
  }

  const startTime = performance.now()

  return new Promise((resolve) => {
    let resolved = false
    const finish = () => {
      if (resolved) return
      resolved = true
      if (progressAnimationFrame) {
        cancelAnimationFrame(progressAnimationFrame)
        progressAnimationFrame = null
      }
      if (fallbackTimeout) {
        clearTimeout(fallbackTimeout)
        fallbackTimeout = null
      }
      loadingProgress.value = 100
      resolve()
    }

    // Fallback garantido caso requestAnimationFrame seja suspenso pelo browser
    fallbackTimeout = setTimeout(finish, durationMs + 50)

    const step = (now: number) => {
      if (resolved) return
      const elapsed = now - startTime
      const progressRatio = Math.min(1, elapsed / durationMs)
      // Easing suave (easeOutQuad)
      const easedRatio = 1 - (1 - progressRatio) * (1 - progressRatio)
      const currentProgress = 20 + Math.round(easedRatio * 77)
      loadingProgress.value = Math.min(97, currentProgress)

      if (progressRatio < 1) {
        progressAnimationFrame = requestAnimationFrame(step)
      } else {
        finish()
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
  if (fallbackTimeout) {
    clearTimeout(fallbackTimeout)
    fallbackTimeout = null
  }
  loadingProgress.value = 100
  setTimeout(() => {
    isPageLoading.value = false
    announceToScreenReader(`Página carregada: ${title}.`)
  }, 120)
}
