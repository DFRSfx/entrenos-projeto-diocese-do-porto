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
        kicker="Modalidades de Intervenção"
        title="Atividades enquadradas no projeto-piloto"
        subtitle="O apoio vicinal centra-se em ações relacionais e pedagógicas simples, excluindo expressamente quaisquer atos clínicos ou transações financeiras."
      />

      <div class="modalities-table-grid">
        <article
          v-for="(item, index) in SUPPORT_TYPES"
          :key="item.title"
          class="modality-card"
        >
          <div class="modality-code-row">
            <span class="modality-code">MOD-0{{ index + 1 }}</span>
            <component :is="iconMap[item.icon]" :size="18" class="modality-icon" aria-hidden="true" />
          </div>
          <h3 class="modality-title">{{ item.title }}</h3>
          <p class="modality-desc">{{ item.description }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.support-section {
  padding: 4.5rem 0;
  background-color: var(--color-bg);
  border-bottom: 1px solid var(--color-border);
}

.modalities-table-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}

@media (min-width: 640px) {
  .modalities-table-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .modalities-table-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.modality-card {
  background-color: #ffffff;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xs);
  padding: 1.75rem 1.5rem;
  display: flex;
  flex-direction: column;
}

.modality-code-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
  padding-bottom: 0.5rem;
  border-bottom: 1px dashed var(--color-border);
}

.modality-code {
  font-family: var(--font-sans);
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--color-accent);
  letter-spacing: 0.05em;
}

.modality-icon {
  color: var(--color-primary);
}

.modality-title {
  font-family: var(--font-serif);
  font-size: 1.15rem;
  font-weight: 600;
  color: var(--color-primary-dark);
  margin-bottom: 0.65rem;
  line-height: 1.35;
}

.modality-desc {
  font-size: 0.9rem;
  color: var(--color-text-muted);
  line-height: 1.6;
  margin: 0;
}
</style>
