<script setup lang="ts">
import { RouterLink } from 'vue-router'
import SectionTitle from '@/components/SectionTitle.vue'
import {
  Users,
  ShieldCheck,
  Lock,
  PhoneCall,
  ArrowRight
} from '@lucide/vue'

const safetyItems = [
  {
    icon: Users,
    title: 'Visitas em Duplas de Jovens',
    desc: 'Menores de 18 anos nunca realizam visitas sozinhos. Vão sempre aos pares ou acompanhados por um animador da paróquia.'
  },
  {
    icon: ShieldCheck,
    title: 'Apoio e Supervisão Paroquial',
    desc: 'Todos os pedidos são analisados pela equipa de adultos responsáveis da paróquia antes de qualquer contacto no terreno.'
  },
  {
    icon: Lock,
    title: 'Sem Dinheiro Nem Medicamentos',
    desc: 'Os voluntários não lidam com dinheiro, cartões bancários, compras de valor nem administram medicamentos.'
  },
  {
    icon: PhoneCall,
    title: 'Privacidade e Respeito pelo Lar',
    desc: 'Todos os dados e conversas são mantidos sob estrito sigilo e conformidade com as regras de proteção de dados.'
  }
]
</script>

<template>
  <section class="safety-section" aria-labelledby="safety-heading">
    <div class="container">
      <SectionTitle
        id="safety-heading"
        kicker="A Nossa Prioridade"
        title="Tranquilidade e segurança para as famílias"
        subtitle="Regras transparentes para que voluntários, idosos e famílias vivam cada momento com total confiança."
      />

      <div class="safety-grid">
        <div
          v-for="item in safetyItems"
          :key="item.title"
          class="card-clean safety-card"
        >
          <div class="safety-icon-box">
            <component :is="item.icon" :size="24" class="safety-icon" aria-hidden="true" />
          </div>
          <h3 class="safety-title">{{ item.title }}</h3>
          <p class="safety-desc">{{ item.desc }}</p>
        </div>
      </div>

      <div class="safety-footer">
        <RouterLink to="/seguranca" class="btn btn-secondary">
          <span>Consultar todas as regras de segurança</span>
          <ArrowRight :size="16" aria-hidden="true" />
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.safety-section {
  padding: 5.5rem 0;
  background-color: var(--color-bg);
  border-bottom: 1px solid var(--color-border);
}

.safety-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.75rem;
  margin-bottom: 2.5rem;
}

@media (min-width: 640px) {
  .safety-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .safety-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}

.safety-card {
  display: flex;
  flex-direction: column;
  padding: 2.25rem 1.75rem;
}

.safety-icon-box {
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

.safety-title {
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 0.5rem;
}

.safety-desc {
  font-size: 0.925rem;
  color: var(--color-text-muted);
  line-height: 1.6;
  margin: 0;
}

.safety-footer {
  display: flex;
  justify-content: flex-start;
}
</style>
