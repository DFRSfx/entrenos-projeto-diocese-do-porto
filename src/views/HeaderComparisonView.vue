<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import {
  LOGO_METADATA,
  headerTestState,
  getLogoUrl,
  type LogoFormat
} from '@/services/headerVariant'
import {
  CheckCircle2,
  ExternalLink,
  Sparkles,
  ArrowRight,
  Eye,
  Layers,
  Crop,
  ShieldCheck,
  HeartHandshake
} from 'lucide-vue-next'
import logoGjs from '@/assets/grupodejovens.png'

const router = useRouter()
const activePreviewFormat = ref<LogoFormat>('rect')

const selectHeader = (num: number) => {
  headerTestState.value.activeLogo = num
  router.push(`/header${num}`)
}
</script>

<template>
  <div class="comparison-page">
    <!-- Hero da Página de Comparação -->
    <header class="comp-hero">
      <div class="container comp-hero-inner">
        <div class="comp-badge">
          <Sparkles :size="14" />
          <span>Laboratório de Identidade Visual · EntreNós</span>
        </div>
        <h1 class="comp-title">Comparação dos 4 Novos Logótipos</h1>
        <p class="comp-subtitle">
          Testa e compara lado a lado as 4 opções de logótipo adicionadas para o cabeçalho oficial do <strong>EntreNós</strong>.
          Cada logótipo foi preparado no <strong>formato retangular cortado</strong> (eliminando margens excessivas),
          no <strong>formato horizontal navbar</strong> e com <strong>versão transparente</strong>.
        </p>

        <!-- Seletor de Formato Global para a Comparação -->
        <div class="comp-format-selector">
          <span class="selector-label">Formato em exibição:</span>
          <div class="format-buttons">
            <button
              type="button"
              class="format-btn"
              :class="{ active: activePreviewFormat === 'rect' }"
              @click="activePreviewFormat = 'rect'"
            >
              <Crop :size="14" />
              <span>Retangular Cortado (Recomendado)</span>
            </button>
            <button
              type="button"
              class="format-btn"
              :class="{ active: activePreviewFormat === 'horiz' }"
              @click="activePreviewFormat = 'horiz'"
            >
              <Layers :size="14" />
              <span>Horizontal Navbar</span>
            </button>
            <button
              type="button"
              class="format-btn"
              :class="{ active: activePreviewFormat === 'rect-transparent' }"
              @click="activePreviewFormat = 'rect-transparent'"
            >
              <Sparkles :size="14" />
              <span>Transparente</span>
            </button>
            <button
              type="button"
              class="format-btn"
              :class="{ active: activePreviewFormat === 'original' }"
              @click="activePreviewFormat = 'original'"
            >
              <span>Quadrado Original (1600x1600)</span>
            </button>
          </div>
        </div>
      </div>
    </header>

    <!-- Secção 1: Simulação Visual dos 4 Cabeçalhos em Ação -->
    <section class="section-headers-preview container">
      <div class="section-heading">
        <h2 class="section-title">1. Simulação do Cabeçalho para Cada Opção</h2>
        <p class="section-desc">
          Vê como cada logótipo se comporta diretamente na barra de navegação, com os menus e o botão de ação.
        </p>
      </div>

      <div class="headers-grid">
        <div
          v-for="meta in LOGO_METADATA"
          :key="meta.id"
          class="header-mockup-card"
        >
          <div class="mockup-top-info">
            <div class="mockup-meta">
              <span class="mockup-badge">Header {{ meta.id }}</span>
              <span class="mockup-name">{{ meta.title }}</span>
            </div>
            <button
              type="button"
              class="mockup-test-btn"
              @click="selectHeader(meta.id)"
              title="Abrir rota dedicada /header"
            >
              <span>Testar no Site Real</span>
              <ArrowRight :size="13" />
            </button>
          </div>

          <!-- Mini Cabeçalho Simulado -->
          <div class="mockup-bar">
            <!-- Logótipo Escolhido -->
            <div class="mockup-logo-area">
              <img
                :src="getLogoUrl(meta.id, activePreviewFormat)"
                :alt="`Pré-visualização do logótipo ${meta.id}`"
                class="mockup-logo-img"
              />
            </div>

            <!-- Navegação Fake para Contexto Visual -->
            <div class="mockup-nav-preview">
              <span class="mockup-nav-link active">Início</span>
              <span class="mockup-nav-link">Como Funciona</span>
              <span class="mockup-nav-link">Voluntariado</span>
              <span class="mockup-nav-link">Sobre</span>
            </div>

            <!-- Botão Fake -->
            <div class="mockup-cta-preview">
              <HeartHandshake :size="12" />
              <span>Voluntariado</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Secção 2: Cartões de Detalhe de Cada Logótipo -->
    <section class="section-details container">
      <div class="section-heading">
        <h2 class="section-title">2. Análise Gráfica e Ficheiros de Cada Logótipo</h2>
        <p class="section-desc">
          Detalhes de corte, proporção de aspecto, paleta cromática e botões diretos de teste.
        </p>
      </div>

      <div class="details-grid">
        <article
          v-for="meta in LOGO_METADATA"
          :key="meta.id"
          class="detail-card"
        >
          <div class="card-header">
            <div class="card-number-badge">#{{ meta.id }}</div>
            <div class="card-header-text">
              <h3 class="card-title">{{ meta.title }}</h3>
              <p class="card-desc">{{ meta.description }}</p>
            </div>
          </div>

          <!-- Visualização das Versões de Corte -->
          <div class="card-previews-group">
            <!-- 1. Retangular Cortado -->
            <div class="preview-item">
              <span class="preview-item-label">
                <Crop :size="12" />
                Retangular Cortado ({{ meta.rectSize }})
              </span>
              <div class="preview-canvas" :style="{ backgroundColor: meta.bg }">
                <img
                  :src="`/logo${meta.id}-rect.png`"
                  :alt="`Logótipo ${meta.id} retangular`"
                  class="preview-image"
                />
              </div>
            </div>

            <!-- 2. Horizontal Navbar -->
            <div class="preview-item">
              <span class="preview-item-label">
                <Layers :size="12" />
                Horizontal Navbar ({{ meta.horizSize }})
              </span>
              <div class="preview-canvas" :style="{ backgroundColor: meta.bg }">
                <img
                  :src="`/logo${meta.id}-horiz.png`"
                  :alt="`Logótipo ${meta.id} horizontal`"
                  class="preview-image-horiz"
                />
              </div>
            </div>
          </div>

          <!-- Especificações Técnicas -->
          <div class="card-specs">
            <div class="spec-row">
              <span class="spec-key">Cor de Fundo:</span>
              <span class="spec-val">
                <span class="color-dot" :style="{ backgroundColor: meta.bg }"></span>
                <code>{{ meta.bg }}</code>
              </span>
            </div>
            <div class="spec-row">
              <span class="spec-key">Cor Dominante:</span>
              <span class="spec-val">
                <span class="color-dot" :style="{ backgroundColor: meta.dominantColor }"></span>
                <code>{{ meta.dominantColor }}</code>
              </span>
            </div>
            <div class="spec-row">
              <span class="spec-key">Proporção Retangular:</span>
              <span class="spec-val font-mono">{{ meta.aspectRect }}</span>
            </div>
            <div class="spec-row">
              <span class="spec-key">Rota Dedicada:</span>
              <RouterLink :to="`/header${meta.id}`" class="spec-route-link">
                <code>/header{{ meta.id }}</code>
                <ExternalLink :size="11" />
              </RouterLink>
            </div>
          </div>

          <!-- Ação Principal do Cartão -->
          <div class="card-footer">
            <button
              type="button"
              class="card-action-btn"
              @click="selectHeader(meta.id)"
            >
              <span>Ver no Cabeçalho (/header{{ meta.id }})</span>
              <ArrowRight :size="14" />
            </button>
          </div>
        </article>
      </div>
    </section>

    <!-- Secção 3: Recomendações de Design e Boas Práticas -->
    <section class="section-tips container">
      <div class="tips-box">
        <div class="tips-icon">
          <ShieldCheck :size="28" />
        </div>
        <div class="tips-content">
          <h3 class="tips-title">Dicas para Escolher o Logótipo Ideal</h3>
          <ul class="tips-list">
            <li>
              <strong>Corte Retangular Ajustado:</strong> Ao eliminar as margens brancas superiores e inferiores das imagens originais de 1600x1600, o logótipo ganha <strong>o dobro da visibilidade</strong> na barra sem expandir a altura do cabeçalho.
            </li>
            <li>
              <strong>Disposição Horizontal:</strong> Para cabeçalhos web modernos, a versão horizontal (com o símbolo ao lado do nome EntreNós) proporciona a leitura mais ergonómica em ecrãs móveis e desktop.
            </li>
            <li>
              <strong>Co-Branding:</strong> Podes optar por substituir o bloco completo <code>.logos-lockup</code> por um dos novos logótipos OU manter a menção <code>+ Grupo de Jovens de Sermonde</code> ao lado do novo logótipo EntreNós.
            </li>
          </ul>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.comparison-page {
  background-color: #f8fafc;
  padding-bottom: 5rem;
  font-family: var(--font-sans);
  color: #0f172a;
}

.comp-hero {
  background: linear-gradient(135deg, #2e1065 0%, #3b0764 50%, #4c1d95 100%);
  color: #ffffff;
  padding: 3.5rem 0 3rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.comp-hero-inner {
  max-width: 900px;
}

.comp-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  background: rgba(255, 255, 255, 0.15);
  padding: 0.3rem 0.8rem;
  border-radius: 9999px;
  font-size: 0.8125rem;
  font-weight: 700;
  color: #facc15;
  margin-bottom: 1rem;
}

.comp-title {
  font-size: clamp(1.8rem, 4vw, 2.75rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  margin-bottom: 1rem;
  line-height: 1.15;
}

.comp-subtitle {
  font-size: 1.05rem;
  line-height: 1.6;
  color: #ede9fe;
  margin-bottom: 1.75rem;
}

.comp-subtitle strong {
  color: #ffffff;
}

.comp-format-selector {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 12px;
  padding: 0.75rem 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.selector-label {
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #e9d5ff;
}

.format-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.format-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.25);
  color: #ffffff;
  padding: 0.4rem 0.75rem;
  border-radius: 8px;
  font-size: 0.8125rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s ease;
}

.format-btn:hover {
  background: rgba(255, 255, 255, 0.22);
}

.format-btn.active {
  background: #ffffff;
  border-color: #ffffff;
  color: #3b0764;
  font-weight: 700;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.15);
}

/* Secções */
.section-heading {
  margin-top: 3rem;
  margin-bottom: 1.5rem;
}

.section-title {
  font-size: 1.5rem;
  font-weight: 800;
  color: #0f172a;
  letter-spacing: -0.02em;
  margin-bottom: 0.4rem;
}

.section-desc {
  font-size: 0.9375rem;
  color: #64748b;
  margin: 0;
}

/* Grelha de Simulações */
.headers-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 1.5rem;
}

.header-mockup-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(15, 23, 42, 0.05);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.header-mockup-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.09);
}

.mockup-top-info {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1rem;
  background-color: #f8fafc;
  border-bottom: 1px solid #e2e8f0;
}

.mockup-meta {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.mockup-badge {
  font-size: 0.6875rem;
  font-weight: 800;
  background-color: #4c1d95;
  color: #ffffff;
  padding: 0.2rem 0.5rem;
  border-radius: 6px;
}

.mockup-name {
  font-size: 0.8125rem;
  font-weight: 700;
  color: #1e293b;
}

.mockup-test-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  background: #f1f5f9;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  padding: 0.25rem 0.55rem;
  font-size: 0.75rem;
  font-weight: 700;
  color: #334155;
  cursor: pointer;
  transition: all 0.15s ease;
}

.mockup-test-btn:hover {
  background: #4c1d95;
  border-color: #4c1d95;
  color: #ffffff;
}

.mockup-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1rem;
  background-color: #ffffff;
  border-bottom: 1px solid #e2e8f0;
  min-height: 64px;
}

.mockup-logo-area {
  display: flex;
  align-items: center;
  flex-shrink: 0;
}

.mockup-logo-img {
  height: 40px;
  max-width: 160px;
  object-fit: contain;
}

.mockup-nav-preview {
  display: flex;
  align-items: center;
  gap: 0.85rem;
}

.mockup-nav-link {
  font-size: 0.75rem;
  font-weight: 600;
  color: #64748b;
}

.mockup-nav-link.active {
  color: #4c1d95;
  font-weight: 700;
}

.mockup-cta-preview {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  background-color: #4c1d95;
  color: #ffffff;
  font-size: 0.6875rem;
  font-weight: 700;
  padding: 0.35rem 0.7rem;
  border-radius: 9999px;
}

@media (max-width: 640px) {
  .mockup-nav-preview {
    display: none;
  }
}

/* Secção de Detalhes dos Ficheiros */
.details-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
}

.detail-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  box-shadow: 0 4px 12px rgba(15, 23, 42, 0.04);
}

.card-header {
  display: flex;
  gap: 0.75rem;
  margin-bottom: 1rem;
}

.card-number-badge {
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background: #f5f3ff;
  border: 1px solid #ddd6fe;
  color: #4c1d95;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.card-title {
  font-size: 1rem;
  font-weight: 800;
  color: #0f172a;
  line-height: 1.2;
  margin-bottom: 0.25rem;
}

.card-desc {
  font-size: 0.78125rem;
  color: #64748b;
  margin: 0;
  line-height: 1.4;
}

.card-previews-group {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-bottom: 1rem;
}

.preview-item {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.preview-item-label {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  font-size: 0.6875rem;
  font-weight: 700;
  color: #475569;
  text-transform: uppercase;
}

.preview-canvas {
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  padding: 0.75rem;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 90px;
}

.preview-image {
  max-height: 80px;
  max-width: 100%;
  object-fit: contain;
}

.preview-image-horiz {
  max-height: 50px;
  max-width: 100%;
  object-fit: contain;
}

.card-specs {
  background-color: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 0.65rem 0.85rem;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  margin-bottom: 1rem;
}

.spec-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 0.75rem;
}

.spec-key {
  color: #64748b;
  font-weight: 500;
}

.spec-val {
  color: #0f172a;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
}

.color-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  border: 1px solid rgba(0, 0, 0, 0.15);
}

.spec-route-link {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  color: #4c1d95;
  font-weight: 700;
  text-decoration: none;
}

.spec-route-link:hover {
  text-decoration: underline;
}

.card-action-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  width: 100%;
  background-color: #4c1d95;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  padding: 0.6rem 1rem;
  font-size: 0.8125rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.15s ease;
}

.card-action-btn:hover {
  background-color: #3b0764;
}

/* Secção Dicas */
.section-tips {
  margin-top: 3rem;
}

.tips-box {
  display: flex;
  gap: 1.25rem;
  background: #ffffff;
  border: 1px solid #c4b5fd;
  border-radius: 16px;
  padding: 1.5rem;
  box-shadow: 0 4px 16px rgba(76, 29, 149, 0.05);
}

.tips-icon {
  width: 50px;
  height: 50px;
  border-radius: 12px;
  background: #f5f3ff;
  color: #4c1d95;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.tips-content {
  flex: 1;
}

.tips-title {
  font-size: 1.15rem;
  font-weight: 800;
  color: #0f172a;
  margin-bottom: 0.75rem;
}

.tips-list {
  margin: 0;
  padding-left: 1.25rem;
  color: #475569;
  font-size: 0.875rem;
  line-height: 1.6;
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.tips-list code {
  background: #f1f5f9;
  padding: 0.1rem 0.35rem;
  border-radius: 4px;
  color: #4c1d95;
  font-weight: 600;
}
</style>
