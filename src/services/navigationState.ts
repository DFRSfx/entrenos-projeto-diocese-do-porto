import { ref } from 'vue'

export const isPageLoading = ref(false)
export const targetPageTitle = ref('Página')
export const loadingProgress = ref(0)
export const liveAnnouncement = ref('')

export function announceToScreenReader(message: string) {
  // Clear and update to ensure screen readers re-announce
  liveAnnouncement.value = ''
  setTimeout(() => {
    liveAnnouncement.value = message
  }, 50)
}

export function startPageTransition(title: string): void {
  targetPageTitle.value = title
  isPageLoading.value = false
  loadingProgress.value = 100
  announceToScreenReader(`A abrir a página: ${title}.`)
}

export function finishPageTransition(title: string) {
  isPageLoading.value = false
  loadingProgress.value = 100
  announceToScreenReader(`Página carregada: ${title}.`)
}
