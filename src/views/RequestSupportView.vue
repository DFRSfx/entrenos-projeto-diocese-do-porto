<script setup lang="ts">
import { RouterLink } from 'vue-router'
import SectionTitle from '@/components/SectionTitle.vue'
import {
  Church,
  Users,
  Building,
  PhoneCall,
  AlertCircle,
  ShieldCheck,
  CheckCircle2
} from '@lucide/vue'

const channels = [
  {
    icon: Church,
    title: 'Atendimento na Paróquia de Sermonde',
    desc: 'Basta dirigir-se ao cartório paroquial ou falar com o pároco e catequistas após as celebrações comunitárias.'
  },
  {
    icon: Users,
    title: 'Sinalização por Familiares ou Vizinhos',
    desc: 'Filhos, netos ou vizinhos que conheçam uma pessoa idosa isolada podem dar a conhecer a situação à paróquia.'
  },
  {
    icon: Building,
    title: 'Entidades Sociais e Vicentinas',
    desc: 'Articulação direta com a Ação Social local e a Conferência Vicentina que já apoiam famílias em Sermonde.'
  },
  {
    icon: PhoneCall,
    title: 'Contacto Telefónico Paroquial',
    desc: 'Linha telefónica paroquial para esclarecer dúvidas e agendar uma primeira visita de contacto sem compromisso.'
  }
]
</script>

<template>
  <div class="request-support-page">
    <!-- Cabeçalho -->
    <section class="page-hero">
      <div class="container">
        <span class="badge-clean">Apoio Comunitário · Sermonde</span>
        <h1 class="page-title">Como solicitar apoio ou sinalizar um idoso</h1>
        <p class="page-intro">
          Pedir apoio deve ser um processo simples, digno e sem burocracias. Privilegiamos sempre
          a conversa direta e a proximidade humana.
        </p>
      </div>
    </section>

    <!-- Canais -->
    <section class="channels-section">
      <div class="container">
        <SectionTitle
          kicker="Canais de Proximidade"
          title="Onde e como entrar em contacto"
          subtitle="Para respeitar a privacidade e a comodidade dos mais velhos, oferecemos várias formas de pedir apoio."
        />

        <div class="channels-grid">
          <div
            v-for="item in channels"
            :key="item.title"
            class="card-clean channel-card"
          >
            <div class="channel-icon-box">
              <component :is="item.icon" :size="22" class="channel-icon" aria-hidden="true" />
            </div>
            <h3 class="channel-title">{{ item.title }}</h3>
            <p class="channel-desc">{{ item.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- O que acontece a seguir -->
    <section class="next-steps-section">
      <div class="container">
        <div class="card-clean next-steps-box">
          <h2 class="next-title">O que acontece após o pedido de apoio?</h2>
          <ul class="clean-list">
            <li class="clean-list-item">
              <CheckCircle2 :size="18" class="step-check" aria-hidden="true" />
              <div>
                <strong>1. Conversa inicial:</strong> Um responsável adulto da paróquia contacta a pessoa ou familiar para compreender as necessidades.
              </div>
            </li>
            <li class="clean-list-item">
              <CheckCircle2 :size="18" class="step-check" aria-hidden="true" />
              <div>
                <strong>2. Apresentação da dupla:</strong> Dois jovens voluntários são apresentados formalmente num primeiro encontro breve e descontraído.
              </div>
            </li>
            <li class="clean-list-item">
              <CheckCircle2 :size="18" class="step-check" aria-hidden="true" />
              <div>
                <strong>3. Visitas ou contactos acordados:</strong> Combinam-se os horários que forem mais convenientes para o idoso e para a família.
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- Aviso de Emergência -->
    <section class="emergency-section">
      <div class="container">
        <div class="card-clean emergency-callout">
          <div class="emergency-icon-col">
            <AlertCircle :size="24" class="alert-icon" aria-hidden="true" />
          </div>
          <div class="emergency-text-col">
            <h3 class="emergency-heading">Em caso de emergência médica ou social</h3>
            <p class="emergency-desc">
              O projeto EntreNós é uma iniciativa de voluntariado relacional e literacia digital. Não substitui os serviços de saúde, apoio domiciliário formal nem emergência. Em situações de urgência médica ou risco imediato, contacte de imediato:
            </p>
            <div class="emergency-badges">
              <span class="emergency-badge"><strong>112</strong> — Emergência Nacional</span>
              <span class="emergency-badge"><strong>808 24 24 24</strong> — Linha SNS 24</span>
              <span class="emergency-badge"><strong>144</strong> — Linha de Emergência Social</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.request-support-page {
  padding-bottom: 4rem;
}

.page-hero {
  background-color: var(--color-bg);
  padding: 3.5rem 0 3rem 0;
  border-bottom: 1px solid var(--color-border);
}

.page-title {
  margin-top: 0.75rem;
  margin-bottom: 1rem;
}

.page-intro {
  font-size: 1.15rem;
  color: var(--color-text-muted);
  max-width: 760px;
  margin: 0;
  line-height: 1.6;
}

/* Canais */
.channels-section {
  padding: 4rem 0;
  background-color: var(--color-bg-alt);
  border-bottom: 1px solid var(--color-border);
}

.channels-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}

@media (min-width: 640px) {
  .channels-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

.channel-card {
  display: flex;
  flex-direction: column;
}

.channel-icon-box {
  width: 44px;
  height: 44px;
  border-radius: var(--radius-md);
  background-color: var(--color-brand-subtle);
  color: var(--color-brand);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1rem;
}

.channel-title {
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 0.5rem;
}

.channel-desc {
  font-size: 0.925rem;
  color: var(--color-text-muted);
  line-height: 1.55;
  margin: 0;
}

/* Passos seguintes */
.next-steps-section {
  padding: 4rem 0;
  background-color: var(--color-bg);
  border-bottom: 1px solid var(--color-border);
}

.next-steps-box {
  padding: 2.25rem 2rem;
}

.next-title {
  font-size: 1.35rem;
  color: var(--color-text);
  margin-bottom: 1.5rem;
}

.step-check {
  color: var(--color-brand);
}

/* Emergência */
.emergency-section {
  padding: 3rem 0;
  background-color: var(--color-bg-alt);
}

.emergency-callout {
  display: flex;
  align-items: flex-start;
  gap: 1.25rem;
  padding: 1.75rem;
  border-left: 4px solid #dc2626;
}

.alert-icon {
  color: #dc2626;
  flex-shrink: 0;
  margin-top: 0.2rem;
}

.emergency-heading {
  font-size: 1.15rem;
  color: var(--color-text);
  margin-bottom: 0.5rem;
}

.emergency-desc {
  font-size: 0.925rem;
  color: var(--color-text-muted);
  line-height: 1.6;
  margin-bottom: 1rem;
}

.emergency-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.emergency-badge {
  font-size: 0.8125rem;
  background-color: #fef2f2;
  color: #991b1b;
  border: 1px solid #fecaca;
  padding: 0.35rem 0.75rem;
  border-radius: var(--radius-sm);
}
</style>
