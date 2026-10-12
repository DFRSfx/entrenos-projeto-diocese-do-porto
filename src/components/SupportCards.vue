<script setup lang="ts">
import SectionTitle from '@/components/SectionTitle.vue'
import { SUPPORT_TYPES } from '@/data/siteContent'
import {
  MessageCircle,
  Users,
  Smartphone,
  PhoneCall,
  BookOpen,
  Sparkles
} from '@lucide/vue'

const iconMap: Record<string, unknown> = {
  MessageCircle,
  Users,
  Smartphone,
  PhoneCall,
  BookOpen,
  Sparkles
}
</script>

<template>
  <section class="support-section" aria-labelledby="support-heading">
    <div class="container">
      <SectionTitle
        id="support-heading"
        kicker="Mais do que tecnologia"
        title="A tecnologia apoia. As pessoas fazem a diferença."
        subtitle="No projeto-piloto, a componente digital serve unicamente para organizar pedidos, voluntários e atividades. Não substitui a conversa, a visita, a escuta ou o cuidado de proximidade."
      />

      <div class="support-grid">
        <div
          v-for="item in SUPPORT_TYPES"
          :key="item.title"
          class="card-base support-card"
        >
          <div class="support-icon-box" aria-hidden="true">
            <component :is="iconMap[item.icon]" :size="24" />
          </div>
          <h3 class="support-card-title">{{ item.title }}</h3>
          <p class="support-card-desc">{{ item.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.support-section {
  padding: 4.5rem 0;
  background-color: var(--color-bg);
}

.support-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}

@media (min-width: 640px) {
  .support-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .support-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.support-card {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.support-icon-box {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background-color: var(--color-primary-subtle);
  color: var(--color-primary);
  margin-bottom: 1.25rem;
}

.support-card-title {
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--color-primary-dark);
  margin-bottom: 0.65rem;
}

.support-card-desc {
  font-size: 0.95rem;
  color: var(--color-text-muted);
  line-height: 1.55;
  margin: 0;
}
</style>
