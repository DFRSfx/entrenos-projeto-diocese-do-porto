<script setup lang="ts">
import { RouterLink } from 'vue-router'
import {
  FileText,
  Download,
  ExternalLink,
  HeartHandshake,
  Smartphone,
  Users,
  ShieldCheck,
  ArrowRight
} from 'lucide-vue-next'

const pdfPath = '/Projeto_EntreNos_Grupo_Jovens_Sermonde.pdf'

const corePillars = [
  {
    icon: HeartHandshake,
    title: 'Combate à Solidão Sénior',
    desc: 'Visitas em duplas e contactos regulares que quebram o isolamento através da escuta com carinho e respeito.'
  },
  {
    icon: Smartphone,
    title: 'Literacia Digital Prática',
    desc: 'Apoio descomplicado no telemóvel para aproximar os idosos de filhos, netos e da sua comunidade.'
  },
  {
    icon: Users,
    title: 'Relação Bidirecional',
    desc: 'Os jovens ensinam o digital e acolhem as histórias, saberes e memórias vivas da freguesia de Sermonde.'
  }
]
</script>

<template>
  <section class="overview-section" aria-labelledby="overview-heading">
    <div class="container">
      <div class="overview-layout">
        <!-- Coluna Esquerda: A Essência do Projeto em Poucas Linhas -->
        <div class="overview-narrative">
          <div class="overview-badge">
            <span class="badge-dot"></span>
            <span>A Missão em Resumo</span>
          </div>

          <h2 id="overview-heading" class="overview-title">
            Estar presente também é cuidar.
          </h2>

          <p class="overview-lead">
            O <strong>EntreNós</strong> é uma iniciativa intergeracional do <strong>Grupo de Jovens de Sermonde</strong> (Paróquia de Sermonde) concebida para a 4.ª edição do concurso <em>«Atreve-te a Sonhar!»</em> da Diocese do Porto.
          </p>

          <!-- 3 Pilares Concisos (Sem Ruído) -->
          <div class="pillars-list">
            <div v-for="pillar in corePillars" :key="pillar.title" class="pillar-item">
              <div class="pillar-icon-box" aria-hidden="true">
                <component :is="pillar.icon" :size="20" />
              </div>
              <div class="pillar-text">
                <h3 class="pillar-title">{{ pillar.title }}</h3>
                <p class="pillar-desc">{{ pillar.desc }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Coluna Direita: Cartão do Dossiê PDF Oficial (2026 Editorial) -->
        <aside class="pdf-card-wrapper">
          <div class="pdf-card">
            <div class="pdf-card-glow" aria-hidden="true"></div>

            <div class="pdf-badge-row">
              <span class="pdf-tag">Documento Oficial</span>
              <span class="pdf-meta-pill">PDF · 6 Páginas · 234 KB</span>
            </div>

            <div class="pdf-icon-banner">
              <div class="pdf-icon-circle">
                <FileText :size="32" class="pdf-icon-svg" />
              </div>
              <div>
                <span class="pdf-kicker">Diocese do Porto · Concurso de Ideias</span>
                <h3 class="pdf-title">Proposta de Projeto EntreNós</h3>
                <p class="pdf-subtitle">Rede de proximidade para combater a solidão e a exclusão digital</p>
              </div>
            </div>

            <!-- Tópicos Abordados no Documento -->
            <div class="pdf-index-box">
              <span class="index-label">Conteúdo do Dossiê:</span>
              <ul class="index-list">
                <li><span>1. Enquadramento e Diagnóstico em Sermonde</span></li>
                <li><span>2. Metas do Piloto (15 voluntários · 10 idosos)</span></li>
                <li><span>3. Metodologia das 4 Fases e Kit EntreNós</span></li>
                <li><span>4. Salvaguardas, RGPD e Regras de Segurança</span></li>
                <li><span>5. Continuidade e Articulação Institucional</span></li>
              </ul>
            </div>

            <!-- Botões de Ação do PDF -->
            <div class="pdf-actions">
              <a
                :href="pdfPath"
                target="_blank"
                rel="noopener noreferrer"
                class="pdf-btn-primary"
                title="Abrir proposta completa em formato PDF"
              >
                <ExternalLink :size="16" aria-hidden="true" />
                <span>Consultar Documento Completo</span>
              </a>

              <a
                :href="pdfPath"
                download="Projeto_EntreNos_Grupo_Jovens_Sermonde.pdf"
                class="pdf-btn-download"
                title="Descarregar PDF para o teu computador"
              >
                <Download :size="16" aria-hidden="true" />
                <span>Descarregar PDF</span>
              </a>
            </div>

            <div class="pdf-footer-note">
              <ShieldCheck :size="14" class="note-shield" aria-hidden="true" />
              <span>Candidatura oficial elaborada pelo Grupo de Jovens de Sermonde (Outubro 2026).</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  </section>
</template>

<style scoped>
.overview-section {
  padding: 5rem 0;
  background-color: #faf9f6;
  border-bottom: 1px solid var(--color-border);
}

@media (min-width: 1024px) {
  .overview-section {
    padding: 6.5rem 0;
  }
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1.25rem;
}

.overview-layout {
  display: grid;
  grid-template-columns: 1fr;
  gap: 3.5rem;
  align-items: center;
}

@media (min-width: 1024px) {
  .overview-layout {
    grid-template-columns: 1.15fr 0.85fr;
    gap: 4.5rem;
  }
}

/* Coluna Narrativa */
.overview-narrative {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.overview-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background-color: var(--color-brand-subtle);
  color: var(--color-brand);
  font-size: 0.8125rem;
  font-weight: 700;
  padding: 0.35rem 0.85rem;
  border-radius: 9999px;
  border: 1px solid var(--color-brand-border);
  margin-bottom: 1.25rem;
}

.badge-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background-color: var(--color-brand);
}

.overview-title {
  font-family: var(--font-sans);
  font-size: clamp(2rem, 3.4vw, 3rem);
  font-weight: 800;
  color: var(--color-text);
  line-height: 1.15;
  letter-spacing: -0.03em;
  margin: 0 0 1rem 0;
}

.overview-lead {
  font-size: 1.125rem;
  color: #475569;
  line-height: 1.65;
  margin: 0 0 2rem 0;
}

.overview-lead strong {
  color: var(--color-brand);
}

.pillars-list {
  display: flex;
  flex-direction: column;
  gap: 1.35rem;
  width: 100%;
}

.pillar-item {
  display: flex;
  align-items: flex-start;
  gap: 1.15rem;
  background-color: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 1.25rem;
  padding: 1.25rem 1.35rem;
  box-shadow: 0 2px 10px rgba(15, 23, 42, 0.02);
  transition: transform 0.2s ease, border-color 0.2s ease;
}

.pillar-item:hover {
  transform: translateY(-2px);
  border-color: var(--color-brand-border);
}

.pillar-icon-box {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background-color: var(--color-brand-subtle);
  border: 1px solid var(--color-brand-border);
  color: var(--color-brand);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.pillar-title {
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--color-text);
  margin: 0 0 0.25rem 0;
}

.pillar-desc {
  font-size: 0.875rem;
  color: #64748b;
  line-height: 1.55;
  margin: 0;
}

/* Coluna Cartão PDF */
.pdf-card-wrapper {
  width: 100%;
}

.pdf-card {
  position: relative;
  background-color: #ffffff;
  border: 1px solid rgba(76, 29, 149, 0.15);
  border-radius: 1.75rem;
  padding: 2.25rem 2rem;
  box-shadow: 0 24px 50px -15px rgba(76, 29, 149, 0.12),
              0 0 1px 1px rgba(15, 23, 42, 0.03);
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  overflow: hidden;
}

.pdf-card-glow {
  position: absolute;
  top: -80px;
  right: -80px;
  width: 220px;
  height: 220px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(124, 58, 237, 0.12) 0%, transparent 70%);
  pointer-events: none;
}

.pdf-badge-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.pdf-tag {
  font-size: 0.75rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-brand);
  background-color: var(--color-brand-subtle);
  border: 1px solid var(--color-brand-border);
  padding: 0.25rem 0.7rem;
  border-radius: 9999px;
}

.pdf-meta-pill {
  font-size: 0.75rem;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-weight: 600;
  color: #64748b;
  background-color: #f1f5f9;
  padding: 0.25rem 0.65rem;
  border-radius: 9999px;
}

.pdf-icon-banner {
  display: flex;
  align-items: flex-start;
  gap: 1.25rem;
}

.pdf-icon-circle {
  width: 58px;
  height: 58px;
  border-radius: 16px;
  background: linear-gradient(135deg, #7c3aed 0%, #4c1d95 100%);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: 0 8px 20px -4px rgba(76, 29, 149, 0.35);
}

.pdf-kicker {
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #64748b;
  display: block;
  margin-bottom: 0.2rem;
}

.pdf-title {
  font-size: 1.25rem;
  font-weight: 800;
  color: #0f172a;
  letter-spacing: -0.02em;
  margin: 0 0 0.25rem 0;
  line-height: 1.3;
}

.pdf-subtitle {
  font-size: 0.875rem;
  color: #64748b;
  line-height: 1.45;
  margin: 0;
}

.pdf-index-box {
  background-color: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 1rem;
  padding: 1.15rem 1.25rem;
}

.index-label {
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--color-brand);
  display: block;
  margin-bottom: 0.65rem;
}

.index-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.index-list li {
  font-size: 0.8125rem;
  color: #334155;
  line-height: 1.4;
  position: relative;
  padding-left: 1rem;
}

.index-list li::before {
  content: '•';
  position: absolute;
  left: 0;
  color: var(--color-brand);
  font-weight: bold;
}

.pdf-actions {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

@media (min-width: 480px) {
  .pdf-actions {
    flex-direction: row;
  }
}

.pdf-btn-primary {
  flex: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.55rem;
  padding: 0.85rem 1.4rem;
  border-radius: 9999px;
  background-color: var(--color-brand);
  color: #ffffff;
  font-size: 0.875rem;
  font-weight: 700;
  text-decoration: none;
  box-shadow: 0 4px 14px rgba(76, 29, 149, 0.25);
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}

.pdf-btn-primary:hover {
  background-color: var(--color-brand-dark);
  transform: translateY(-1px);
  box-shadow: 0 6px 20px rgba(76, 29, 149, 0.35);
}

.pdf-btn-download {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.85rem 1.25rem;
  border-radius: 9999px;
  background-color: #ffffff;
  color: #334155;
  border: 1px solid #cbd5e1;
  font-size: 0.875rem;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.2s ease;
}

.pdf-btn-download:hover {
  background-color: #f8fafc;
  border-color: var(--color-brand-border);
  color: var(--color-brand);
}

.pdf-footer-note {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.75rem;
  color: #64748b;
  border-top: 1px solid #f1f5f9;
  padding-top: 0.85rem;
}

.note-shield {
  color: #10b981;
  flex-shrink: 0;
}
</style>
