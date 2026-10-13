<script setup lang="ts">
import { RouterLink } from 'vue-router'
import {
  Church,
  Users,
  Compass,
  Heart,
  ShieldCheck,
  ArrowRight,
  FileText,
  Award,
  Sparkle,
  Calendar,
  MapPin,
  ExternalLink
} from 'lucide-vue-next'

import ods03 from '@/assets/ods/03.png'
import ods04 from '@/assets/ods/04.png'
import ods10 from '@/assets/ods/10.png'
import ods11 from '@/assets/ods/11.png'
import ods17 from '@/assets/ods/17.png'

const milestones = [
  {
    year: 'Diagnóstico',
    title: 'O olhar dos jovens sobre a freguesia',
    desc: 'Ao conviverem em Sermonde, os jovens reparam no isolamento de vizinhos idosos e no fosso crescente provocado pelas tecnologias móveis.'
  },
  {
    year: 'A Ideia',
    title: 'A conceção do projeto EntreNós',
    desc: 'Desenhar um modelo de proximidade estruturado: visitas semanais em duplas com Kit EntreNós, escuta atenta e apoio digital sem custos.'
  },
  {
    year: 'Candidatura',
    title: '«Atreve-te a Sonhar!» (SDPJ Porto)',
    desc: 'Submissão da proposta à 4.ª edição do concurso diocesano para validar o piloto com 15 voluntários e 10 famílias apoiadas.'
  }
]

const odsGoals = [
  {
    img: ods03,
    title: 'Saúde e Bem-Estar',
    code: 'ODS 03',
    desc: 'Redução da depressão e do sentimento de abandono através da convivência regular.'
  },
  {
    img: ods04,
    title: 'Educação de Qualidade',
    code: 'ODS 04',
    desc: 'Literacia digital prática e aprendizagem recíproca entre jovens e seniores.'
  },
  {
    img: ods10,
    title: 'Reduzir Desigualdades',
    code: 'ODS 10',
    desc: 'Inclusão da terceira idade no mundo conectado e redução da exclusão social.'
  },
  {
    img: ods11,
    title: 'Comunidades Sustentáveis',
    code: 'ODS 11',
    desc: 'Uma freguesia de Sermonde mais unida, coesa e atenta a quem vive sozinho.'
  },
  {
    img: ods17,
    title: 'Parcerias para as Metas',
    code: 'ODS 17',
    desc: 'Cooperação ativa entre Paróquia de Sermonde, Diocese do Porto e famílias.'
  }
]
</script>

<template>
  <div class="about-page">
    <!-- Hero com Caráter Comunitário & Paroquial -->
    <header class="about-hero">
      <div class="container hero-container">
        <div class="hero-chip">
          <Church :size="15" class="chip-icon" />
          <span>Paróquia de Sermonde · Diocese do Porto</span>
        </div>

        <h1 class="hero-title">
          Nascido da juventude de Sermonde para a nossa terra.
        </h1>

        <p class="hero-lead">
          O <strong>EntreNós</strong> não é uma aplicação distante: é uma iniciativa viva do Grupo de Jovens de Sermonde que une gerações, resgata memórias locais e combate o isolamento através do afeto e da proximidade.
        </p>

        <div class="hero-tags">
          <div class="tag-pill">
            <MapPin :size="14" class="pill-icon" />
            <span>Sermonde, Vila Nova de Gaia</span>
          </div>
          <div class="tag-pill">
            <Award :size="14" class="pill-icon" />
            <span>4.ª Edição «Atreve-te a Sonhar!»</span>
          </div>
        </div>
      </div>
    </header>

    <!-- As Raízes do Projeto em 3 Marcos Visuais -->
    <section class="milestones-section">
      <div class="container">
        <div class="section-intro">
          <span class="sub-kicker">Origem e Percurso</span>
          <h2 class="section-title">Como uma inquietação se transformou numa resposta concreta</h2>
          <p class="section-desc">
            Três momentos que deram vida à proposta comunitária agora em avaliação diocesana.
          </p>
        </div>

        <div class="milestones-grid">
          <div v-for="m in milestones" :key="m.year" class="milestone-card">
            <div class="milestone-badge">{{ m.year }}</div>
            <h3 class="milestone-title">{{ m.title }}</h3>
            <p class="milestone-desc">{{ m.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Ficha de Identidade & Dossiê Oficial -->
    <section class="identity-section">
      <div class="container">
        <div class="identity-box">
          <div class="identity-left">
            <span class="sub-kicker">Estrutura e Enquadramento</span>
            <h3 class="identity-title">Quem promove e como está organizado?</h3>
            <p class="identity-desc">
              O projeto é liderado pelos elementos do <strong>Grupo de Jovens de Sermonde</strong>, sob orientação pastoral da <strong>Paróquia de São Pedro de Sermonde</strong> e acompanhado por adultos de referência comunitária.
            </p>

            <div class="identity-points">
              <div class="id-point">
                <strong>Equipa Dinamizadora:</strong>
                <span>Jovens voluntários de Sermonde (14 a 30 anos).</span>
              </div>
              <div class="id-point">
                <strong>Supervisão Pastoral:</strong>
                <span>Pároco e animadores paroquiais de Sermonde.</span>
              </div>
              <div class="id-point">
                <strong>Contexto Concurso:</strong>
                <span>Secretariado Diocesano da Pastoral Juvenil (SDPJ) da Diocese do Porto.</span>
              </div>
            </div>
          </div>

          <div class="identity-right">
            <div class="dossier-card">
              <div class="dossier-top">
                <FileText :size="24" class="dossier-icon" />
                <div>
                  <h4 class="dossier-name">Dossiê de Candidatura Oficial</h4>
                  <span class="dossier-meta">Documento Formal · 6 Páginas · 234 KB</span>
                </div>
              </div>
              <p class="dossier-text">
                Contém o cronograma de 3 meses, modelo de governança, orçamento do Kit EntreNós e indicadores de impacto do piloto.
              </p>
              <a
                href="/Projeto_EntreNos_Grupo_Jovens_Sermonde.pdf"
                target="_blank"
                rel="noopener noreferrer"
                class="dossier-btn"
              >
                <span>Abrir Dossiê Completo (PDF)</span>
                <ExternalLink :size="15" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Alinhamento com os ODS (Imagens Oficiais em Destaque) -->
    <section class="ods-section">
      <div class="container">
        <div class="section-intro">
          <span class="sub-kicker">Compromisso com o Futuro</span>
          <h2 class="section-title">Alinhado com os Objetivos de Desenvolvimento Sustentável</h2>
          <p class="section-desc">
            A ação local em Sermonde contribui para as metas globais de dignidade humana e redução das desigualdades.
          </p>
        </div>

        <div class="ods-grid">
          <div v-for="ods in odsGoals" :key="ods.code" class="ods-card">
            <div class="ods-img-box">
              <img :src="ods.img" :alt="ods.title" class="ods-img" width="70" height="70" />
            </div>
            <div class="ods-body">
              <span class="ods-code">{{ ods.code }}</span>
              <h3 class="ods-title">{{ ods.title }}</h3>
              <p class="ods-desc">{{ ods.desc }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Chamada para a Ação -->
    <section class="about-action-section">
      <div class="container">
        <div class="action-banner">
          <div>
            <h3 class="action-title">Quer fazer parte desta história em Sermonde?</h3>
            <p class="action-desc">
              Temos as portas abertas para novos jovens voluntários e para famílias que desejem acolher este apoio.
            </p>
          </div>
          <div class="action-btns">
            <RouterLink to="/participar" class="primary-pill">
              <span>Quero ser Voluntário</span>
              <ArrowRight :size="15" />
            </RouterLink>
            <RouterLink to="/pedir-apoio" class="secondary-pill">
              <span>Sinalizar um Idoso</span>
            </RouterLink>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.about-page {
  background-color: #ffffff;
  color: #1e293b;
  min-height: 100vh;
}

.container {
  max-width: 1140px;
  margin: 0 auto;
  padding: 0 1.5rem;
}

/* ==========================================================================
   Hero
   ========================================================================== */
.about-hero {
  padding: 4rem 0 3.5rem 0;
  background: linear-gradient(180deg, #fbfbfe 0%, #f5f3ff 100%);
  border-bottom: 1px solid #e2e8f0;
}

.hero-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background-color: rgba(124, 58, 237, 0.08);
  border: 1px solid rgba(124, 58, 237, 0.2);
  color: #6b21a8;
  font-size: 0.8125rem;
  font-weight: 700;
  padding: 0.3rem 0.85rem;
  border-radius: 9999px;
  margin-bottom: 1.25rem;
}

.chip-icon {
  color: #7c3aed;
}

.hero-title {
  font-size: clamp(2rem, 3.8vw, 3.1rem);
  font-weight: 800;
  color: #0f172a;
  letter-spacing: -0.03em;
  line-height: 1.18;
  max-width: 820px;
  margin: 0 0 1.15rem 0;
}

.hero-lead {
  font-size: 1.125rem;
  line-height: 1.68;
  color: #475569;
  max-width: 720px;
  margin: 0 0 2rem 0;
}

.hero-lead strong {
  color: #0f172a;
  font-weight: 700;
}

.hero-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.tag-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.45rem 0.95rem;
  background-color: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 9999px;
  font-size: 0.85rem;
  font-weight: 600;
  color: #334155;
  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
}

.pill-icon {
  color: #7c3aed;
}

/* ==========================================================================
   Secções Gerais
   ========================================================================== */
.section-intro {
  text-align: center;
  max-width: 700px;
  margin: 0 auto 3rem auto;
}

.sub-kicker {
  display: inline-block;
  font-size: 0.75rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: #7c3aed;
  margin-bottom: 0.5rem;
}

.section-title {
  font-size: clamp(1.65rem, 2.5vw, 2.25rem);
  font-weight: 800;
  color: #0f172a;
  letter-spacing: -0.02em;
  line-height: 1.25;
  margin: 0 0 0.75rem 0;
}

.section-desc {
  font-size: 1rem;
  line-height: 1.6;
  color: #64748b;
  margin: 0;
}

/* ==========================================================================
   Milestones
   ========================================================================== */
.milestones-section {
  padding: 5rem 0;
  border-bottom: 1px solid #f1f5f9;
}

.milestones-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}

@media (min-width: 768px) {
  .milestones-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.milestone-card {
  background-color: #fbfbfe;
  border: 1px solid #e2e8f0;
  border-radius: 1.25rem;
  padding: 2rem;
  display: flex;
  flex-direction: column;
}

.milestone-badge {
  display: inline-block;
  align-self: flex-start;
  font-size: 0.75rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #7c3aed;
  background-color: #f5f3ff;
  border: 1px solid rgba(124, 58, 237, 0.2);
  padding: 0.25rem 0.65rem;
  border-radius: 9999px;
  margin-bottom: 1.25rem;
}

.milestone-title {
  font-size: 1.15rem;
  font-weight: 800;
  color: #0f172a;
  margin: 0 0 0.65rem 0;
}

.milestone-desc {
  font-size: 0.9rem;
  line-height: 1.6;
  color: #64748b;
  margin: 0;
}

/* ==========================================================================
   Identity & Dossier
   ========================================================================== */
.identity-section {
  padding: 5rem 0;
  background-color: #f8fafc;
  border-bottom: 1px solid #e2e8f0;
}

.identity-box {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2.5rem;
  align-items: center;
}

@media (min-width: 900px) {
  .identity-box {
    grid-template-columns: 1.2fr 1fr;
    gap: 3.5rem;
  }
}

.identity-title {
  font-size: clamp(1.5rem, 2.2vw, 2rem);
  font-weight: 800;
  color: #0f172a;
  letter-spacing: -0.02em;
  margin: 0.35rem 0 0.85rem 0;
}

.identity-desc {
  font-size: 0.95rem;
  line-height: 1.65;
  color: #475569;
  margin: 0 0 1.5rem 0;
}

.identity-points {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.id-point {
  display: flex;
  flex-direction: column;
  font-size: 0.875rem;
  line-height: 1.5;
  color: #475569;
}

.id-point strong {
  color: #0f172a;
}

.dossier-card {
  background-color: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 1.25rem;
  padding: 2rem;
  box-shadow: 0 8px 24px -4px rgba(15, 23, 42, 0.08);
}

.dossier-top {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  margin-bottom: 1.15rem;
}

.dossier-icon {
  color: #d97706;
  flex-shrink: 0;
}

.dossier-name {
  font-size: 1.05rem;
  font-weight: 800;
  color: #0f172a;
  margin: 0;
}

.dossier-meta {
  font-size: 0.75rem;
  color: #64748b;
  font-weight: 500;
}

.dossier-text {
  font-size: 0.875rem;
  line-height: 1.6;
  color: #475569;
  margin: 0 0 1.5rem 0;
}

.dossier-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.35rem;
  border-radius: 9999px;
  background-color: #7c3aed;
  color: #ffffff;
  font-size: 0.875rem;
  font-weight: 700;
  text-decoration: none;
  transition: all 0.2s ease;
}

.dossier-btn:hover {
  background-color: #6d28d9;
}

/* ==========================================================================
   ODS
   ========================================================================== */
.ods-section {
  padding: 5rem 0;
  border-bottom: 1px solid #f1f5f9;
}

.ods-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
}

@media (min-width: 600px) {
  .ods-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .ods-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.ods-card {
  background-color: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 1rem;
  padding: 1.4rem;
  display: flex;
  align-items: flex-start;
  gap: 1.15rem;
  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.04);
}

.ods-img-box {
  width: 64px;
  height: 64px;
  border-radius: 10px;
  overflow: hidden;
  flex-shrink: 0;
}

.ods-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.ods-body {
  display: flex;
  flex-direction: column;
}

.ods-code {
  font-size: 0.7rem;
  font-weight: 800;
  color: #7c3aed;
  text-transform: uppercase;
}

.ods-title {
  font-size: 0.95rem;
  font-weight: 800;
  color: #0f172a;
  margin: 0.15rem 0 0.35rem 0;
}

.ods-desc {
  font-size: 0.8125rem;
  line-height: 1.5;
  color: #64748b;
  margin: 0;
}

/* ==========================================================================
   Action Banner
   ========================================================================== */
.about-action-section {
  padding: 4.5rem 0;
  background-color: #ffffff;
}

.action-banner {
  background: linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%);
  border-radius: 1.5rem;
  padding: 2.75rem 2.5rem;
  color: #ffffff;
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
}

@media (min-width: 800px) {
  .action-banner {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
}

.action-title {
  font-size: 1.45rem;
  font-weight: 800;
  color: #ffffff;
  margin: 0 0 0.5rem 0;
}

.action-desc {
  font-size: 0.925rem;
  line-height: 1.6;
  color: #cbd5e1;
  max-width: 580px;
  margin: 0;
}

.action-btns {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  flex-shrink: 0;
}

.primary-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.75rem 1.4rem;
  border-radius: 9999px;
  background-color: #7c3aed;
  color: #ffffff;
  font-size: 0.875rem;
  font-weight: 700;
  text-decoration: none;
  transition: all 0.2s ease;
}

.primary-pill:hover {
  background-color: #6d28d9;
}

.secondary-pill {
  display: inline-flex;
  align-items: center;
  padding: 0.75rem 1.35rem;
  border-radius: 9999px;
  background-color: rgba(255, 255, 255, 0.1);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.2);
  font-size: 0.875rem;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.2s ease;
}

.secondary-pill:hover {
  background-color: rgba(255, 255, 255, 0.2);
}
</style>
