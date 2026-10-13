<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import {
  MessageCircle,
  Users,
  Smartphone,
  PhoneCall,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Heart,
  FileText,
  Clock,
  ShieldCheck,
  CalendarCheck,
  Sparkle
} from 'lucide-vue-next'

const activeStep = ref(0)

const steps = [
  {
    num: '01',
    phase: 'Sinalização',
    timing: '5 minutos',
    title: 'Sinalizar com discrição e respeito',
    summary: 'O pedido de contacto é feito pelo próprio idoso, por um familiar, vizinho ou pela paróquia.',
    details: [
      'Sem burocracias ou formulários complicados',
      'Pode ser feito por telefone, na igreja ou através do site',
      'Confidencialidade absoluta sobre a situação familiar'
    ],
    badge: 'Ponto de Partida'
  },
  {
    num: '02',
    phase: 'Enquadramento',
    timing: 'Até 48 horas',
    title: 'Avaliação pela equipa paroquial',
    summary: 'A coordenação do Grupo de Jovens e os adultos responsáveis analisam o perfil e as preferências.',
    details: [
      'Confirmação de que o apoio se enquadra na nossa missão de companhia',
      'Escolha da dupla de jovens mais adequada aos interesses da pessoa',
      'Contacto prévio com a família ou cuidador de referência'
    ],
    badge: 'Supervisão Atenta'
  },
  {
    num: '03',
    phase: 'O Encontro',
    timing: '1h a 1h30 por sessão',
    title: 'Visitas semanais em duplas',
    summary: 'Dois voluntários realizam a visita com calma, escuta sincera e apoio prático.',
    details: [
      'Menores de idade participam sempre em duplas identificadas',
      'Conversa com afeto, apoio no telemóvel ou pequeno passeio no exterior',
      'Respeito rigoroso pelo espaço, hábitos e ritmo de cada lar'
    ],
    badge: 'Coração da Missão'
  },
  {
    num: '04',
    phase: 'Acompanhamento',
    timing: 'Semanal / Mensal',
    title: 'Partilha e continuidade fraterna',
    summary: 'Reuniões regulares de reflexão com a paróquia para garantir o bem-estar de todos.',
    details: [
      'Espaço de escuta e suporte emocional para os jovens voluntários',
      'Avaliação mútua da satisfação do idoso e dos seus familiares',
      'Planeamento conjunto dos pequenos encontros comunitários'
    ],
    badge: 'Laços Duradouros'
  }
]

const whatWeDo = [
  {
    title: 'Conversa e Escuta Ativa',
    desc: 'Ouvir memórias de vida, partilhar histórias de Sermonde e oferecer uma presença amiga.'
  },
  {
    title: 'Apoio Digital Sem Pressas',
    desc: 'Ensinar a fazer videochamadas com a família, rever fotos antigas e esclarecer dúvidas no telemóvel.'
  },
  {
    title: 'Pequenos Passeios e Leituras',
    desc: 'Caminhadas suaves pelo centro da freguesia e leitura conjunta de notícias ou livros.'
  },
  {
    title: 'Momentos Comunitários',
    desc: 'Pequenos encontros festivos e lanches intergeracionais organizados no salão da paróquia.'
  }
]

const whatWeDoNot = [
  {
    title: 'Cuidados Médicos ou Enfermagem',
    desc: 'Não administramos medicação nem executamos quaisquer atos de saúde clínica.'
  },
  {
    title: 'Gestão de Dinheiro ou Bancos',
    desc: 'Não lidamos com quantias em dinheiro, compras comerciais nem cartões multibanco.'
  },
  {
    title: 'Tarefas Domésticas Pesadas',
    desc: 'Não substituímos os serviços profissionais de apoio domiciliário ou limpezas.'
  },
  {
    title: 'Emergências e Socorro',
    desc: 'Em situações agudas ou imprevistas, acionamos imediatamente o 112 ou a GNR local.'
  }
]
</script>

<template>
  <div class="how-page">
    <!-- Hero Editorial Imersivo com Respiração -->
    <header class="how-hero">
      <div class="container hero-layout">
        <div class="hero-content">
          <div class="eyebrow-chip">
            <span class="pulse-point"></span>
            <span>Metodologia & Transparência · Sermonde</span>
          </div>

          <h1 class="hero-headline">
            Uma ponte simples e segura entre duas gerações.
          </h1>

          <p class="hero-lead">
            O <strong>EntreNós</strong> foi desenhado para ser leve, humano e transparente. Em apenas 4 passos claros, organizamos o encontro entre a energia jovem e a sabedoria dos mais velhos na nossa freguesia.
          </p>

          <div class="hero-quick-facts">
            <div class="fact-pill">
              <Clock :size="15" class="fact-icon" />
              <span>Sessões de 1h30</span>
            </div>
            <div class="fact-pill">
              <Users :size="15" class="fact-icon" />
              <span>Sempre em Duplas</span>
            </div>
            <div class="fact-pill">
              <ShieldCheck :size="15" class="fact-icon" />
              <span>Acompanhado por Adultos</span>
            </div>
          </div>
        </div>
      </div>
    </header>

    <!-- O Percurso em 4 Fases (Timeline Interativa Fácil de Ler) -->
    <section class="timeline-section">
      <div class="container">
        <div class="section-lead-header">
          <span class="sub-kicker">O Caminho do Apoio</span>
          <h2 class="section-title">Como tudo acontece, do primeiro contacto ao encontro regular</h2>
          <p class="section-desc">
            Cada etapa é acompanhada pela paróquia para garantir que quem acolhe e quem visita se sente seguro e em casa.
          </p>
        </div>

        <div class="steps-interactive-grid">
          <!-- Coluna 1: Lista Seletora dos Passos -->
          <div class="steps-nav-col">
            <button
              v-for="(st, idx) in steps"
              :key="st.num"
              type="button"
              class="step-nav-btn"
              :class="{ 'is-active': activeStep === idx }"
              @click="activeStep = idx"
            >
              <div class="step-nav-num">{{ st.num }}</div>
              <div class="step-nav-texts">
                <span class="step-nav-phase">{{ st.phase }}</span>
                <strong class="step-nav-title">{{ st.title }}</strong>
              </div>
              <span class="step-nav-tag">{{ st.timing }}</span>
            </button>
          </div>

          <!-- Coluna 2: Painel em Destaque do Passo Ativo -->
          <div class="step-focus-panel">
            <div class="focus-card">
              <div class="focus-card-top">
                <div class="focus-phase-badge">
                  <span class="focus-badge-dot"></span>
                  <span>Fase {{ steps[activeStep].num }} · {{ steps[activeStep].badge }}</span>
                </div>
                <span class="focus-duration">{{ steps[activeStep].timing }}</span>
              </div>

              <h3 class="focus-title">{{ steps[activeStep].title }}</h3>
              <p class="focus-summary">{{ steps[activeStep].summary }}</p>

              <div class="focus-details-box">
                <h4 class="details-heading">Garantias e cuidados desta etapa:</h4>
                <ul class="details-list">
                  <li v-for="(pt, pIdx) in steps[activeStep].details" :key="pIdx" class="detail-item">
                    <CheckCircle2 :size="18" class="check-icon" aria-hidden="true" />
                    <span>{{ pt }}</span>
                  </li>
                </ul>
              </div>

              <div class="focus-footer-nav">
                <button
                  type="button"
                  class="step-cycle-btn"
                  :disabled="activeStep === 0"
                  @click="activeStep = Math.max(0, activeStep - 1)"
                >
                  Anterior
                </button>
                <div class="dots-indicator">
                  <span
                    v-for="(_, i) in steps"
                    :key="i"
                    class="dot-ind"
                    :class="{ active: i === activeStep }"
                    @click="activeStep = i"
                  ></span>
                </div>
                <button
                  type="button"
                  class="step-cycle-btn next"
                  :disabled="activeStep === steps.length - 1"
                  @click="activeStep = Math.min(steps.length - 1, activeStep + 1)"
                >
                  Seguinte
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Comparação Direta: O Que Fazemos vs O Que NÃO Fazemos -->
    <section class="boundaries-contrast-section">
      <div class="container">
        <div class="section-lead-header">
          <span class="sub-kicker">Transparência Total</span>
          <h2 class="section-title">Limites claros de atuação para total serenidade</h2>
          <p class="section-desc">
            Saber com precisão o que está ao nosso alcance protege os seniores, orienta os jovens voluntários e descansa as famílias.
          </p>
        </div>

        <div class="contrast-grid">
          <!-- Coluna Verde: O Que Fazemos -->
          <div class="contrast-col do-col">
            <div class="contrast-header">
              <div class="contrast-icon-box do-icon" aria-hidden="true">
                <Heart :size="20" />
              </div>
              <div>
                <h3 class="contrast-title">O que fazemos com o coração</h3>
                <span class="contrast-sub">Apoio voluntário e proximidade relacional</span>
              </div>
            </div>

            <ul class="contrast-list">
              <li v-for="item in whatWeDo" :key="item.title" class="contrast-item">
                <CheckCircle2 :size="18" class="contrast-check" aria-hidden="true" />
                <div class="contrast-text">
                  <strong>{{ item.title }}</strong>
                  <p>{{ item.desc }}</p>
                </div>
              </li>
            </ul>
          </div>

          <!-- Coluna Cinza/Alerta: O Que Não Fazemos -->
          <div class="contrast-col dont-col">
            <div class="contrast-header">
              <div class="contrast-icon-box dont-icon" aria-hidden="true">
                <AlertTriangle :size="20" />
              </div>
              <div>
                <h3 class="contrast-title">O que NÃO fazemos (e reencaminhamos)</h3>
                <span class="contrast-sub">Competência de profissionais especializados</span>
              </div>
            </div>

            <ul class="contrast-list">
              <li v-for="item in whatWeDoNot" :key="item.title" class="contrast-item">
                <XCircle :size="18" class="contrast-cross" aria-hidden="true" />
                <div class="contrast-text">
                  <strong>{{ item.title }}</strong>
                  <p>{{ item.desc }}</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Bloco Editorial do Dossiê em PDF & Próximo Passo -->
    <section class="how-cta-section">
      <div class="container">
        <div class="how-cta-card">
          <div class="how-cta-left">
            <span class="cta-kicker">Candidatura Oficial</span>
            <h3 class="cta-title">Quer consultar o protocolo detalhado do projeto?</h3>
            <p class="cta-desc">
              Todos os procedimentos, formulários de consentimento informado, matriz de riscos e métricas de impacto do piloto de Sermonde estão disponíveis no documento oficial submetido à Diocese do Porto.
            </p>
            <div class="cta-actions">
              <a
                href="/Projeto_EntreNos_Grupo_Jovens_Sermonde.pdf"
                target="_blank"
                rel="noopener noreferrer"
                class="cta-pdf-btn"
              >
                <FileText :size="16" aria-hidden="true" />
                <span>Descarregar Dossiê Oficial (PDF)</span>
              </a>
              <RouterLink to="/pedir-apoio" class="cta-link-secondary">
                <span>Precisa de apoio? Fale connosco</span>
                <ArrowRight :size="15" aria-hidden="true" />
              </RouterLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.how-page {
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
   Hero Editorial
   ========================================================================== */
.how-hero {
  padding: 4rem 0 3.5rem 0;
  background: linear-gradient(180deg, #fbfbfe 0%, #f5f3ff 100%);
  border-bottom: 1px solid #e2e8f0;
}

.hero-layout {
  display: flex;
  flex-direction: column;
}

.eyebrow-chip {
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

.pulse-point {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background-color: #7c3aed;
}

.hero-headline {
  font-size: clamp(2rem, 3.8vw, 3.1rem);
  font-weight: 800;
  color: #0f172a;
  letter-spacing: -0.03em;
  line-height: 1.18;
  max-width: 820px;
  margin: 0 0 1.25rem 0;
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

.hero-quick-facts {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.fact-pill {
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

.fact-icon {
  color: #7c3aed;
}

/* ==========================================================================
   Secções Gerais e Cabeçalhos
   ========================================================================== */
.section-lead-header {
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
  margin-bottom: 0.65rem;
}

.section-title {
  font-size: clamp(1.65rem, 2.5vw, 2.25rem);
  font-weight: 800;
  color: #0f172a;
  letter-spacing: -0.02em;
  line-height: 1.25;
  margin: 0 0 0.85rem 0;
}

.section-desc {
  font-size: 1rem;
  line-height: 1.6;
  color: #64748b;
  margin: 0;
}

/* ==========================================================================
   Timeline Interativa em Grid Assimétrico
   ========================================================================== */
.timeline-section {
  padding: 5rem 0;
  border-bottom: 1px solid #f1f5f9;
}

.steps-interactive-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  align-items: start;
}

@media (min-width: 900px) {
  .steps-interactive-grid {
    grid-template-columns: 1.1fr 1.35fr;
    gap: 3rem;
  }
}

.steps-nav-col {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.step-nav-btn {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.1rem 1.25rem;
  border-radius: 1rem;
  background-color: #f8fafc;
  border: 1px solid #e2e8f0;
  cursor: pointer;
  text-align: left;
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
  position: relative;
}

.step-nav-btn:hover {
  background-color: #f1f5f9;
  border-color: #cbd5e1;
  transform: translateX(3px);
}

.step-nav-btn.is-active {
  background-color: #ffffff;
  border-color: #7c3aed;
  box-shadow: 0 8px 24px -4px rgba(124, 58, 237, 0.15);
}

.step-nav-num {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 1.15rem;
  font-weight: 800;
  color: #94a3b8;
  transition: color 0.2s ease;
}

.step-nav-btn.is-active .step-nav-num {
  color: #7c3aed;
}

.step-nav-texts {
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}

.step-nav-phase {
  font-size: 0.6875rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #64748b;
}

.step-nav-title {
  font-size: 0.95rem;
  font-weight: 700;
  color: #1e293b;
  margin-top: 0.15rem;
}

.step-nav-tag {
  font-size: 0.75rem;
  font-weight: 600;
  color: #64748b;
  background-color: #ffffff;
  padding: 0.25rem 0.6rem;
  border-radius: 9999px;
  border: 1px solid #e2e8f0;
  white-space: nowrap;
}

/* Painel de Foco */
.focus-card {
  background-color: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 1.25rem;
  padding: 2.25rem;
  box-shadow: 0 12px 32px -6px rgba(15, 23, 42, 0.08);
  display: flex;
  flex-direction: column;
}

.focus-card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.25rem;
}

.focus-phase-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #7c3aed;
  background-color: #f5f3ff;
  border: 1px solid rgba(124, 58, 237, 0.2);
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
}

.focus-badge-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: #7c3aed;
}

.focus-duration {
  font-size: 0.8125rem;
  font-weight: 600;
  color: #64748b;
}

.focus-title {
  font-size: 1.45rem;
  font-weight: 800;
  color: #0f172a;
  letter-spacing: -0.02em;
  margin: 0 0 0.85rem 0;
  line-height: 1.3;
}

.focus-summary {
  font-size: 1rem;
  line-height: 1.65;
  color: #475569;
  margin: 0 0 1.5rem 0;
}

.focus-details-box {
  background-color: #fbfbfe;
  border: 1px solid #f1f5f9;
  border-radius: 0.85rem;
  padding: 1.25rem;
  margin-bottom: 1.75rem;
}

.details-heading {
  font-size: 0.8125rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #64748b;
  margin: 0 0 0.85rem 0;
}

.details-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.detail-item {
  display: flex;
  align-items: flex-start;
  gap: 0.65rem;
  font-size: 0.9rem;
  line-height: 1.5;
  color: #334155;
}

.check-icon {
  color: #10b981;
  flex-shrink: 0;
  margin-top: 0.15rem;
}

.focus-footer-nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-top: 1px solid #f1f5f9;
  padding-top: 1.25rem;
  margin-top: auto;
}

.step-cycle-btn {
  font-size: 0.8125rem;
  font-weight: 700;
  color: #475569;
  background-color: #f1f5f9;
  border: none;
  padding: 0.45rem 1rem;
  border-radius: 0.5rem;
  cursor: pointer;
  transition: all 0.15s ease;
}

.step-cycle-btn:hover:not(:disabled) {
  background-color: #e2e8f0;
  color: #0f172a;
}

.step-cycle-btn.next {
  background-color: #7c3aed;
  color: #ffffff;
}

.step-cycle-btn.next:hover:not(:disabled) {
  background-color: #6d28d9;
}

.step-cycle-btn:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.dots-indicator {
  display: flex;
  gap: 0.4rem;
}

.dot-ind {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: #cbd5e1;
  cursor: pointer;
  transition: all 0.2s ease;
}

.dot-ind.active {
  width: 24px;
  border-radius: 9999px;
  background-color: #7c3aed;
}

/* ==========================================================================
   Contraste O Que Fazemos vs Não Fazemos
   ========================================================================== */
.boundaries-contrast-section {
  padding: 5rem 0;
  background-color: #fbfbfe;
  border-bottom: 1px solid #e2e8f0;
}

.contrast-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
}

@media (min-width: 768px) {
  .contrast-grid {
    grid-template-columns: 1fr 1fr;
  }
}

.contrast-col {
  background-color: #ffffff;
  border-radius: 1.25rem;
  padding: 2rem;
  border: 1px solid #e2e8f0;
  box-shadow: 0 4px 16px -2px rgba(15, 23, 42, 0.05);
}

.contrast-col.do-col {
  border-top: 4px solid #10b981;
}

.contrast-col.dont-col {
  border-top: 4px solid #f59e0b;
}

.contrast-header {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  margin-bottom: 1.75rem;
  padding-bottom: 1.25rem;
  border-bottom: 1px solid #f1f5f9;
}

.contrast-icon-box {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.do-icon {
  background-color: #ecfdf5;
  color: #059669;
}

.dont-icon {
  background-color: #fffbeb;
  color: #d97706;
}

.contrast-title {
  font-size: 1.15rem;
  font-weight: 800;
  color: #0f172a;
  margin: 0;
  line-height: 1.25;
}

.contrast-sub {
  font-size: 0.75rem;
  color: #64748b;
  font-weight: 500;
}

.contrast-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.contrast-item {
  display: flex;
  align-items: flex-start;
  gap: 0.85rem;
}

.contrast-check {
  color: #10b981;
  flex-shrink: 0;
  margin-top: 0.2rem;
}

.contrast-cross {
  color: #f59e0b;
  flex-shrink: 0;
  margin-top: 0.2rem;
}

.contrast-text strong {
  display: block;
  font-size: 0.925rem;
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 0.2rem;
}

.contrast-text p {
  font-size: 0.85rem;
  color: #64748b;
  line-height: 1.5;
  margin: 0;
}

/* ==========================================================================
   Card de Ação e Dossiê PDF
   ========================================================================== */
.how-cta-section {
  padding: 4.5rem 0;
  background-color: #ffffff;
}

.how-cta-card {
  background: linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%);
  border-radius: 1.5rem;
  padding: 3rem 2.5rem;
  color: #ffffff;
  box-shadow: 0 16px 40px -10px rgba(15, 23, 42, 0.25);
}

.cta-kicker {
  display: inline-block;
  font-size: 0.75rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: #a78bfa;
  margin-bottom: 0.5rem;
}

.cta-title {
  font-size: clamp(1.4rem, 2.2vw, 1.95rem);
  font-weight: 800;
  color: #f8fafc;
  letter-spacing: -0.02em;
  margin: 0 0 0.85rem 0;
  line-height: 1.3;
}

.cta-desc {
  font-size: 0.95rem;
  line-height: 1.65;
  color: #cbd5e1;
  max-width: 720px;
  margin: 0 0 2rem 0;
}

.cta-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem;
}

.cta-pdf-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.75rem 1.45rem;
  background-color: #fbbf24;
  color: #0f172a;
  border-radius: 9999px;
  font-size: 0.875rem;
  font-weight: 700;
  text-decoration: none;
  box-shadow: 0 4px 14px rgba(251, 191, 36, 0.3);
  transition: all 0.2s ease;
}

.cta-pdf-btn:hover {
  background-color: #f59e0b;
  transform: translateY(-2px);
}

.cta-link-secondary {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.75rem 1.35rem;
  background-color: rgba(255, 255, 255, 0.1);
  color: #ffffff;
  border-radius: 9999px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  font-size: 0.875rem;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.2s ease;
}

.cta-link-secondary:hover {
  background-color: rgba(255, 255, 255, 0.2);
}
</style>
