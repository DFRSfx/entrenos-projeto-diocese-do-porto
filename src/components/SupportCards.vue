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
        kicker="O Que Fazem os Voluntários"
        title="Atividades práticas de apoio"
        subtitle="Ações simples de proximidade humana e entreajuda, sem complexidade nem burocracia."
      />

      <div class="activities-grid">
        <article
          v-for="item in SUPPORT_TYPES"
          :key="item.title"
          class="card-clean activity-card"
        >
          <div class="activity-icon-box">
            <component :is="iconMap[item.icon]" :size="22" class="activity-icon" aria-hidden="true" />
          </div>
          <h3 class="activity-title">{{ item.title }}</h3>
          <p class="activity-desc">{{ item.description }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.support-section {
  padding: 5.5rem 0;
  background-color: var(--color-bg-alt);
  border-bottom: 1px solid var(--color-border);
}

.activities-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.75rem;
}

@media (min-width: 640px) {
  .activities-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .activities-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.activity-card {
  display: flex;
  flex-direction: column;
  padding: 2.25rem 2rem;
}

.activity-icon-box {
  width: 46px;
  height: 46px;
  border-radius: var(--radius-md);
  background-color: var(--color-brand-subtle);
  border: 1px solid var(--color-brand-border);
  color: var(--color-brand);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.25rem;
}

.activity-title {
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 0.5rem;
}

.activity-desc {
  font-size: 0.925rem;
  color: var(--color-text-muted);
  line-height: 1.6;
  margin: 0;
}
</style>
