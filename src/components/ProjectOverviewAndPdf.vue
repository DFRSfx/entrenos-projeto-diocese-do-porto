<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import {
  FileText,
  Download,
  ExternalLink,
  HeartHandshake,
  Smartphone,
  Users,
  ShieldCheck,
  CheckCircle2,
  BookOpen,
  ArrowUpRight,
  Sparkle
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

const dossierChapters = [
  {
    num: '01',
    title: 'Diagnóstico Comunitário',
    desc: 'Isolamento sénior e necessidades reais em Sermonde'
  },
  {
    num: '02',
    title: 'Metas do Piloto',
    desc: '15 voluntários e 10 famílias idosas acompanhadas'
  },
  {
    num: '03',
    title: 'Metodologia & Kit EntreNós',
    desc: 'O roteiro em 4 fases e materiais práticos de visita'
  },
  {
    num: '04',
    title: 'Salvaguardas Éticas & RGPD',
    desc: 'Proteção de menores, sigilo e consentimento formal'
  },
  {
    num: '05',
    title: 'Continuidade & Articulação',
    desc: 'Parceria com a Paróquia e sustentabilidade a longo prazo'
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
            <span>A Missão em Resumo · Sermonde</span>
          </div>

          <h2 id="overview-heading" class="overview-title">
            Estar presente também é cuidar.
          </h2>

          <p class="overview-lead">
            O <strong>EntreNós</strong> é uma iniciativa intergeracional do <strong>Grupo de Jovens de Sermonde</strong> (Paróquia de Sermonde) concebida para a 4.ª edição do concurso <em>«Atreve-te a Sonhar!»</em> da Diocese do Porto.
          </p>

          <!-- 3 Pilares Concisos com Craftmanship -->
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

        <!-- Coluna Direita: Cartão do Dossiê PDF Oficial (Refinado & Editorial) -->
        <aside class="pdf-card-wrapper">
          <div class="pdf-folio-card">
            <!-- Barra Superior com Metadados e Selo -->
            <div class="folio-header-row">
              <div class="folio-badge-official">
                <span class="official-dot"></span>
                <span>Documento Oficial</span>
              </div>
              <div class="folio-meta-tags">
                <span class="meta-tag format">PDF</span>
                <span class="meta-tag pages">6 Páginas</span>
                <span class="meta-tag size">234 KB</span>
              </div>
            </div>

            <!-- Identidade da Candidatura -->
            <div class="folio-identity">
              <div class="folio-doc-icon-box">
                <div class="doc-icon-layer">
                  <FileText :size="26" class="doc-icon-main" />
                </div>
                <div class="doc-folded-corner" aria-hidden="true"></div>
              </div>

              <div class="folio-headings">
                <span class="folio-eyebrow">Diocese do Porto · Concurso de Ideias</span>
                <h3 class="folio-title">Proposta de Projeto EntreNós</h3>
                <p class="folio-subtitle">
                  Rede de proximidade para combater a solidão e a exclusão digital
                </p>
              </div>
            </div>

            <!-- Índice Estruturado do Dossiê (Editorial Table of Contents) -->
            <div class="folio-index-container">
              <div class="index-header">
                <span class="index-caption">Conteúdo do Dossiê</span>
                <span class="index-count">5 Capítulos</span>
              </div>

              <div class="index-items-list">
                <div
                  v-for="chap in dossierChapters"
                  :key="chap.num"
                  class="index-row-item"
                >
                  <span class="index-mono-num">{{ chap.num }}</span>
                  <div class="index-row-text">
                    <strong class="index-row-title">{{ chap.title }}</strong>
                    <span class="index-row-desc">{{ chap.desc }}</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Botões de Ação Perfeitamente Equilibrados (Sem Quebras Estranhas de Linha) -->
            <div class="folio-actions-cluster">
              <a
                :href="pdfPath"
                target="_blank"
                rel="noopener noreferrer"
                class="folio-primary-btn"
                title="Abrir o dossiê oficial completo em PDF num novo separador"
              >
                <BookOpen :size="16" aria-hidden="true" />
                <span>Abrir Dossiê Completo</span>
                <ArrowUpRight :size="15" class="btn-arrow" aria-hidden="true" />
              </a>

              <a
                :href="pdfPath"
                download="Projeto_EntreNos_Grupo_Jovens_Sermonde.pdf"
                class="folio-secondary-btn"
                title="Descarregar ficheiro PDF para guardar no computador"
              >
                <Download :size="15" aria-hidden="true" />
                <span>Descarregar PDF</span>
              </a>
            </div>

            <!-- Rodapé de Validação Paroquial -->
            <footer class="folio-footer-strip">
              <div class="footer-seal-icon" aria-hidden="true">
                <ShieldCheck :size="15" />
              </div>
              <p class="footer-seal-text">
                Candidatura oficial elaborada pelo <strong>Grupo de Jovens de Sermonde</strong> (Outubro 2026).
              </p>
            </footer>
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

/* ==========================================================================
   CARTÃO EDITORIAL DO DOSSIÊ PDF (Folio Card 2026)
   ========================================================================== */
.pdf-card-wrapper {
  width: 100%;
}

.pdf-folio-card {
  position: relative;
  background: #ffffff;
  border: 1px solid rgba(124, 58, 237, 0.16);
  border-radius: 1.75rem;
  padding: 2rem 1.85rem;
  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.8) inset,
              0 20px 48px -12px rgba(76, 29, 149, 0.1),
              0 4px 16px rgba(15, 23, 42, 0.04);
  display: flex;
  flex-direction: column;
  gap: 1.4rem;
  transition: box-shadow 0.3s ease, transform 0.3s ease;
}

.pdf-folio-card:hover {
  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.9) inset,
              0 28px 56px -12px rgba(76, 29, 149, 0.16),
              0 8px 24px rgba(15, 23, 42, 0.06);
}

/* Barra Superior com Selo e Metadados */
.folio-header-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.65rem;
  padding-bottom: 0.5rem;
}

.folio-badge-official {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.75rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #6b21a8;
  background-color: #f5f3ff;
  border: 1px solid rgba(124, 58, 237, 0.2);
  padding: 0.3rem 0.75rem;
  border-radius: 9999px;
}

.official-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: #7c3aed;
  box-shadow: 0 0 8px rgba(124, 58, 237, 0.6);
}

.folio-meta-tags {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
}

.meta-tag {
  font-size: 0.75rem;
  font-weight: 600;
  color: #475569;
  background-color: #f1f5f9;
  border: 1px solid #e2e8f0;
  padding: 0.2rem 0.55rem;
  border-radius: 6px;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
}

.meta-tag.format {
  font-weight: 800;
  color: #7c3aed;
  background-color: #f5f3ff;
  border-color: rgba(124, 58, 237, 0.18);
}

/* Identidade / Cabeçalho do Dossiê */
.folio-identity {
  display: flex;
  align-items: flex-start;
  gap: 1.15rem;
}

.folio-doc-icon-box {
  position: relative;
  width: 52px;
  height: 52px;
  border-radius: 14px;
  background: linear-gradient(135deg, #7c3aed 0%, #4c1d95 100%);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: 0 8px 20px -4px rgba(76, 29, 149, 0.35);
}

.doc-icon-layer {
  display: flex;
  align-items: center;
  justify-content: center;
}

.doc-icon-main {
  color: #ffffff;
}

.folio-headings {
  display: flex;
  flex-direction: column;
}

.folio-eyebrow {
  font-size: 0.725rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #64748b;
  margin-bottom: 0.25rem;
}

.folio-title {
  font-size: 1.25rem;
  font-weight: 800;
  color: #0f172a;
  letter-spacing: -0.02em;
  line-height: 1.25;
  margin: 0 0 0.3rem 0;
}

.folio-subtitle {
  font-size: 0.875rem;
  color: #475569;
  line-height: 1.45;
  margin: 0;
}

/* ==========================================================================
   Índice Estruturado (Editorial Table of Contents)
   ========================================================================== */
.folio-index-container {
  background: #fbfbfe;
  border: 1px solid #e2e8f0;
  border-radius: 1.15rem;
  padding: 1.15rem 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.index-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid #f1f5f9;
  padding-bottom: 0.5rem;
}

.index-caption {
  font-size: 0.725rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #7c3aed;
}

.index-count {
  font-size: 0.7rem;
  font-weight: 600;
  color: #94a3b8;
  font-family: ui-monospace, SFMono-Regular, monospace;
}

.index-items-list {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
}

.index-row-item {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  padding: 0.4rem 0.5rem;
  border-radius: 0.5rem;
  transition: background-color 0.15s ease;
}

.index-row-item:hover {
  background-color: #f1f5f9;
}

.index-mono-num {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.75rem;
  font-weight: 800;
  color: #7c3aed;
  background-color: #f5f3ff;
  border: 1px solid rgba(124, 58, 237, 0.15);
  padding: 0.15rem 0.45rem;
  border-radius: 5px;
  line-height: 1.2;
  flex-shrink: 0;
  margin-top: 0.1rem;
}

.index-row-text {
  display: flex;
  flex-direction: column;
  line-height: 1.35;
}

.index-row-title {
  font-size: 0.825rem;
  font-weight: 700;
  color: #1e293b;
}

.index-row-desc {
  font-size: 0.75rem;
  color: #64748b;
  margin-top: 0.1rem;
}

/* ==========================================================================
   Botões de Ação Perfeitamente Proporcionados
   ========================================================================== */
.folio-actions-cluster {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  width: 100%;
}

@media (min-width: 520px) {
  .folio-actions-cluster {
    flex-direction: row;
    align-items: stretch;
  }
}

.folio-primary-btn {
  flex: 1.3;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.85rem 1.25rem;
  border-radius: 9999px;
  background: linear-gradient(135deg, #7c3aed 0%, #581c87 100%);
  color: #ffffff;
  font-size: 0.875rem;
  font-weight: 700;
  text-decoration: none;
  white-space: nowrap;
  box-shadow: 0 4px 14px rgba(124, 58, 237, 0.3);
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}

.folio-primary-btn:hover {
  background: linear-gradient(135deg, #6d28d9 0%, #4c1d95 100%);
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(124, 58, 237, 0.4);
}

.btn-arrow {
  color: #e9d5ff;
  transition: transform 0.2s ease;
}

.folio-primary-btn:hover .btn-arrow {
  transform: translate(2px, -2px);
}

.folio-secondary-btn {
  flex: 0.9;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  padding: 0.85rem 1.15rem;
  border-radius: 9999px;
  background-color: #ffffff;
  color: #334155;
  border: 1px solid #cbd5e1;
  font-size: 0.85rem;
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
  transition: all 0.2s ease;
}

.folio-secondary-btn:hover {
  background-color: #f8fafc;
  border-color: #7c3aed;
  color: #7c3aed;
  transform: translateY(-1px);
}

/* ==========================================================================
   Rodapé de Autenticidade
   ========================================================================== */
.folio-footer-strip {
  display: flex;
  align-items: flex-start;
  gap: 0.6rem;
  padding-top: 0.85rem;
  border-top: 1px solid #f1f5f9;
}

.footer-seal-icon {
  color: #10b981;
  flex-shrink: 0;
  margin-top: 0.1rem;
}

.footer-seal-text {
  font-size: 0.775rem;
  line-height: 1.45;
  color: #64748b;
  margin: 0;
}

.footer-seal-text strong {
  color: #1e293b;
}
</style>
