<script setup lang="ts">
import { RouterLink } from 'vue-router'
import {
  ShieldCheck,
  Users,
  FileCheck,
  AlertTriangle,
  ArrowRight,
  ShieldAlert,
  CheckCircle2,
  Lock,
  HeartHandshake,
  PhoneCall,
  FileText
} from 'lucide-vue-next'

const trianglePillars = [
  {
    target: 'Para a Pessoa Sénior',
    icon: HeartHandshake,
    accent: '#059669',
    bg: '#ecfdf5',
    title: 'Respeito e Dignidade no Lar',
    points: [
      'Nenhum voluntário entra sem autorização prévia e expressa do idoso ou da família.',
      'Total sigilo sobre conversas íntimas, rotinas e situação sociofamiliar.',
      'Proibição absoluta de manusear cartões bancários, dinheiro vivo ou heranças.'
    ]
  },
  {
    target: 'Para o Jovem Voluntário',
    icon: Users,
    accent: '#7c3aed',
    bg: '#f5f3ff',
    title: 'Ambiente Seguro e Apoiado',
    points: [
      'Visitas estritamente em duplas identificadas (nunca um jovem sozinho).',
      'Para menores de 18 anos: autorização escrita e presencial dos encarregados.',
      'Linha de apoio direto com o adulto de referência e animador da paróquia.'
    ]
  },
  {
    target: 'Para a Família e Paróquia',
    icon: ShieldCheck,
    accent: '#0284c7',
    bg: '#f0f9ff',
    title: 'Transparência e Supervisão',
    points: [
      'Canal de contacto permanente com o coordenador paroquial responsável.',
      'Registo de presenças e sumário informal de cada sessão realizada.',
      'Reuniões quinzenais de avaliação e salvaguarda do bem-estar comunitário.'
    ]
  }
]

const goldenRules = [
  {
    num: '01',
    title: 'Duplas Obrigatórias',
    desc: 'Nenhuma visita domiciliária se realiza com apenas um voluntário. A presença em dupla garante conforto emocional e segurança mútua.'
  },
  {
    num: '02',
    title: 'Zero Gestão Financeira',
    desc: 'Os jovens não fazem pagamentos, não recebem gratificações monetárias nem acedem a contas bancárias ou cadernetas.'
  },
  {
    num: '03',
    title: 'Sem Intervenção Médica',
    desc: 'O voluntariado foca-se na companhia e apoio digital. Não administramos comprimidos nem tratamentos de enfermagem.'
  },
  {
    num: '04',
    title: 'Consentimento Livre e Informado',
    desc: 'Tanto o idoso como a família têm total liberdade para pausar ou cancelar o apoio a qualquer momento sem justificação.'
  },
  {
    num: '05',
    title: 'Supervisão Ativa de Adultos',
    desc: 'A equipa coordenadora da Paróquia de Sermonde acompanha a evolução das duplas e mantém reuniões de suporte contínuo.'
  },
  {
    num: '06',
    title: 'Sigilo e Proteção de Dados',
    desc: 'Fotografias e registos só são recolhidos com autorização explícita para o arquivo paroquial e relatório de candidatura.'
  }
]
</script>

<template>
  <div class="safety-page">
    <!-- Hero Reafirmador e Confiável -->
    <header class="safety-hero">
      <div class="container hero-container">
        <div class="hero-chip">
          <ShieldCheck :size="15" class="chip-icon" />
          <span>Salvaguardas & Código Ético · Sermonde</span>
        </div>

        <h1 class="hero-title">
          Confiança total para quem acolhe e para quem visita.
        </h1>

        <p class="hero-lead">
          Nenhuma visita acontece ao acaso. O <strong>EntreNós</strong> baseia-se num protocolo paroquial rigoroso que protege a intimidade dos idosos, orienta os voluntários e descansa as famílias.
        </p>

        <div class="hero-tags">
          <div class="tag-badge">
            <Lock :size="14" class="tag-icon" />
            <span>Consentimento Informado</span>
          </div>
          <div class="tag-badge">
            <Users :size="14" class="tag-icon" />
            <span>Visitas em Dupla</span>
          </div>
          <div class="tag-badge">
            <FileCheck :size="14" class="tag-icon" />
            <span>Supervisão Paroquial</span>
          </div>
        </div>
      </div>
    </header>

    <!-- O Triângulo de Salvaguarda (3 Colunas Temáticas) -->
    <section class="triangle-section">
      <div class="container">
        <div class="section-intro">
          <span class="sub-kicker">O Triângulo da Salvaguarda</span>
          <h2 class="section-title">Proteção estruturada para todas as partes envolvidas</h2>
          <p class="section-desc">
            Cada pilar responde a preocupações reais com medidas preventivas concretas.
          </p>
        </div>

        <div class="triangle-grid">
          <article
            v-for="p in trianglePillars"
            :key="p.target"
            class="triangle-card"
            :style="{ '--accent-color': p.accent }"
          >
            <div class="card-top">
              <div class="target-tag" :style="{ backgroundColor: p.bg, color: p.accent }">
                <component :is="p.icon" :size="15" />
                <span>{{ p.target }}</span>
              </div>
              <h3 class="card-main-title">{{ p.title }}</h3>
            </div>

            <ul class="points-stack">
              <li v-for="(pt, idx) in p.points" :key="idx" class="point-stack-item">
                <CheckCircle2 :size="16" class="point-bullet" :style="{ color: p.accent }" />
                <span>{{ pt }}</span>
              </li>
            </ul>
          </article>
        </div>
      </div>
    </section>

    <!-- As 6 Regras de Ouro Invioláveis -->
    <section class="golden-rules-section">
      <div class="container">
        <div class="section-intro">
          <span class="sub-kicker">Diretrizes Práticas</span>
          <h2 class="section-title">As 6 regras de ouro que orientam cada encontro</h2>
          <p class="section-desc">
            Princípios simples e diretos partilhados com todos os voluntários na sessão de formação prévia.
          </p>
        </div>

        <div class="rules-grid">
          <div v-for="rule in goldenRules" :key="rule.num" class="rule-box">
            <div class="rule-num-box">{{ rule.num }}</div>
            <div class="rule-content">
              <h3 class="rule-heading">{{ rule.title }}</h3>
              <p class="rule-text">{{ rule.desc }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Protocolo de Emergência e Articulação Local -->
    <section class="protocol-section">
      <div class="container">
        <div class="protocol-banner">
          <div class="banner-left">
            <div class="banner-badge">
              <AlertTriangle :size="15" />
              <span>Protocolo de Salvaguarda</span>
            </div>
            <h3 class="banner-title">O que fazemos perante uma urgência imprevista?</h3>
            <p class="banner-desc">
              Se durante uma visita os voluntários identificarem uma indisposição de saúde, queda ou situação de perigo iminente, o procedimento é claro: contactam de imediato o <strong>112 (Emergência Nacional)</strong> e comunicam de seguida à equipa paroquial e aos familiares sinalizados.
            </p>
          </div>

          <div class="banner-right">
            <div class="emergency-card">
              <div class="em-title">Contactos de Apoio Imediato</div>
              <ul class="em-list">
                <li><strong>Emergência Nacional:</strong> 112</li>
                <li><strong>GNR Grijó / Sermonde:</strong> 227 458 100</li>
                <li><strong>Paróquia de Sermonde:</strong> Contacto de apoio pastoral</li>
              </ul>
              <a
                href="/Projeto_EntreNos_Grupo_Jovens_Sermonde.pdf"
                target="_blank"
                rel="noopener noreferrer"
                class="em-pdf-link"
              >
                <FileText :size="14" />
                <span>Ver Matriz de Riscos no PDF Oficial</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.safety-page {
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
.safety-hero {
  padding: 4rem 0 3.5rem 0;
  background: linear-gradient(180deg, #fbfbfe 0%, #f0fdf4 100%);
  border-bottom: 1px solid #e2e8f0;
}

.hero-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background-color: rgba(5, 150, 105, 0.08);
  border: 1px solid rgba(5, 150, 105, 0.2);
  color: #047857;
  font-size: 0.8125rem;
  font-weight: 700;
  padding: 0.3rem 0.85rem;
  border-radius: 9999px;
  margin-bottom: 1.25rem;
}

.chip-icon {
  color: #059669;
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

.tag-badge {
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

.tag-icon {
  color: #059669;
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
  color: #059669;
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
   O Triângulo de Salvaguarda
   ========================================================================== */
.triangle-section {
  padding: 5rem 0;
  border-bottom: 1px solid #f1f5f9;
}

.triangle-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.75rem;
}

@media (min-width: 860px) {
  .triangle-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.triangle-card {
  background-color: #ffffff;
  border: 1px solid #e2e8f0;
  border-top: 4px solid var(--accent-color);
  border-radius: 1.25rem;
  padding: 2rem;
  box-shadow: 0 4px 16px -2px rgba(15, 23, 42, 0.05);
  display: flex;
  flex-direction: column;
}

.card-top {
  margin-bottom: 1.5rem;
}

.target-tag {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.75rem;
  font-weight: 700;
  padding: 0.3rem 0.75rem;
  border-radius: 9999px;
  margin-bottom: 0.85rem;
}

.card-main-title {
  font-size: 1.2rem;
  font-weight: 800;
  color: #0f172a;
  margin: 0;
  line-height: 1.3;
}

.points-stack {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.point-stack-item {
  display: flex;
  align-items: flex-start;
  gap: 0.65rem;
  font-size: 0.875rem;
  line-height: 1.55;
  color: #475569;
}

.point-bullet {
  flex-shrink: 0;
  margin-top: 0.2rem;
}

/* ==========================================================================
   As 6 Regras de Ouro
   ========================================================================== */
.golden-rules-section {
  padding: 5rem 0;
  background-color: #fbfbfe;
  border-bottom: 1px solid #e2e8f0;
}

.rules-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}

@media (min-width: 768px) {
  .rules-grid {
    grid-template-columns: 1fr 1fr;
  }
}

.rule-box {
  background-color: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 1rem;
  padding: 1.5rem;
  display: flex;
  align-items: flex-start;
  gap: 1.25rem;
  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.03);
}

.rule-num-box {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background-color: #f1f5f9;
  color: #0f172a;
  font-family: ui-monospace, SFMono-Regular, monospace;
  font-size: 1rem;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.rule-content {
  display: flex;
  flex-direction: column;
}

.rule-heading {
  font-size: 1.05rem;
  font-weight: 800;
  color: #0f172a;
  margin: 0 0 0.35rem 0;
}

.rule-text {
  font-size: 0.875rem;
  line-height: 1.55;
  color: #64748b;
  margin: 0;
}

/* ==========================================================================
   Protocolo de Emergência
   ========================================================================== */
.protocol-section {
  padding: 4.5rem 0;
  background-color: #ffffff;
}

.protocol-banner {
  background-color: #0f172a;
  color: #ffffff;
  border-radius: 1.5rem;
  padding: 2.75rem 2.5rem;
  display: grid;
  grid-template-columns: 1fr;
  gap: 2.5rem;
  align-items: center;
}

@media (min-width: 900px) {
  .protocol-banner {
    grid-template-columns: 1.3fr 1fr;
  }
}

.banner-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.75rem;
  font-weight: 700;
  color: #f59e0b;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin-bottom: 0.75rem;
}

.banner-title {
  font-size: 1.45rem;
  font-weight: 800;
  color: #ffffff;
  margin: 0 0 0.85rem 0;
}

.banner-desc {
  font-size: 0.95rem;
  line-height: 1.65;
  color: #cbd5e1;
  margin: 0;
}

.banner-desc strong {
  color: #ffffff;
}

.emergency-card {
  background-color: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 1rem;
  padding: 1.5rem;
}

.em-title {
  font-size: 0.875rem;
  font-weight: 800;
  color: #ffffff;
  margin-bottom: 0.85rem;
}

.em-list {
  list-style: none;
  padding: 0;
  margin: 0 0 1.25rem 0;
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  font-size: 0.85rem;
  color: #cbd5e1;
}

.em-list strong {
  color: #f8fafc;
}

.em-pdf-link {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.8125rem;
  font-weight: 700;
  color: #fbbf24;
  text-decoration: none;
  transition: color 0.15s ease;
}

.em-pdf-link:hover {
  color: #f59e0b;
  text-decoration: underline;
}
</style>
