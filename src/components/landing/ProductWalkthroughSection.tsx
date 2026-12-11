import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ClipboardList, Calculator, FileText, Users, ArrowRight, CheckCircle2 } from 'lucide-react';

export interface WalkthroughModule {
  id: string;
  tabLabel: string;
  title: string;
  summary: string;
  steps: string[];
  ctaLabel: string;
  ctaHref?: string;
  icon: React.ComponentType<{ size?: number; color?: string }>;
}

const MODULES: WalkthroughModule[] = [
  {
    id: 'gestao',
    tabLabel: 'Controle da Obra',
    title: 'Acompanhe gastos, compras e etapas sem planilhas',
    summary:
      'Veja em uma tela quanto foi orçado, quanto já foi gasto e o que precisa ser comprado para a próxima fase.',
    steps: [
      'Cadastre sua obra e defina o orçamento total.',
      'Registre despesas por categoria ou envie foto da nota fiscal.',
      'Acompanhe o progresso das etapas e a lista de compras integrada.',
    ],
    ctaLabel: 'Começar minha obra',
    icon: ClipboardList,
  },
  {
    id: 'calculadoras',
    tabLabel: 'Calculadoras',
    title: 'Mais de 80 calculadoras técnicas prontas para usar',
    summary:
      'Evite sobras e falta de material no canteiro com cálculos de alvenaria, concreto, pisos, pintura e fiação NBR 5410.',
    steps: [
      'Escolha o serviço (tijolos, concreto, piso ou dimensionamento elétrico).',
      'Informe as medidas do ambiente ou a distância em metros do circuito.',
      'Receba a lista exata de materiais com margem de perda e preços.',
    ],
    ctaLabel: 'Abrir calculadoras grátis',
    ctaHref: '/calculadoras',
    icon: Calculator,
  },
  {
    id: 'orcamentos',
    tabLabel: 'Orçamentos PDF',
    title: 'Propostas profissionais e agenda no mesmo lugar',
    summary:
      'Para prestadores, arquitetos e engenheiros criarem orçamentos com logomarca, gerenciarem clientes e recebimentos.',
    steps: [
      'Monte o orçamento detalhado por item e mão de obra.',
      'Exporte em PDF pronto para enviar pelo WhatsApp.',
      'Transforme orçamentos aprovados em lançamentos financeiros e agenda.',
    ],
    ctaLabel: 'Criar meu orçamento',
    icon: FileText,
  },
  {
    id: 'connect',
    tabLabel: 'Connect',
    title: 'Encontre profissionais ou divulgue seu trabalho',
    summary:
      'Perfil público com portfólio, especialidades e avaliações reais de obras entregues para gerar novos contratos.',
    steps: [
      'Configure sua especialidade, cidade de atendimento e fotos de serviços.',
      'Receba avaliações de clientes ao concluir cada etapa.',
      'Receba pedidos de orçamento diretamente no seu WhatsApp.',
    ],
    ctaLabel: 'Criar perfil no Connect',
    icon: Users,
  },
];

interface ProductWalkthroughSectionProps {
  activeTab: string;
  onTabChange: (id: string) => void;
  onAction: () => void;
}

export function ProductWalkthroughSection({
  activeTab,
  onTabChange,
  onAction,
}: ProductWalkthroughSectionProps) {
  const current = MODULES.find((m) => m.id === activeTab) || MODULES[0];

  const handleSpotlightMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <section className="landing-section" id="o-que-faz">
      <div className="landing-container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <h2 className="landing-section-title">
            O que o aplicativo <span className="text-gradient">faz na prática</span>
          </h2>
          <p className="landing-section-subtitle">
            Selecione uma função abaixo para ver como a CentralObra funciona no dia a dia.
          </p>
        </motion.div>

        <div className="walkthrough-grid">
          {/* Left: Interactive Selector List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {MODULES.map((mod) => {
              const active = mod.id === current.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => onTabChange(mod.id)}
                  style={{
                    position: 'relative',
                    textAlign: 'left',
                    padding: '16px 18px',
                    borderRadius: 18,
                    border: active ? '1px solid rgba(255, 107, 0, 0.45)' : '1px solid var(--surface-card-border)',
                    background: 'transparent',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    color: 'var(--text-main)',
                    overflow: 'hidden',
                  }}
                >
                  {active && (
                    <motion.div
                      layoutId="walkthrough-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      style={{
                        position: 'absolute',
                        inset: 0,
                        background: 'var(--surface-card-bg)',
                        boxShadow: 'inset 0 1px 0 var(--surface-card-highlight), var(--shadow-card)',
                        borderRadius: 18,
                        zIndex: 0,
                      }}
                    />
                  )}
                  <div
                    style={{
                      position: 'relative',
                      zIndex: 1,
                      width: 40,
                      height: 40,
                      borderRadius: 12,
                      background: active ? 'rgba(255, 107, 0, 0.16)' : 'var(--surface-tile-bg)',
                      color: active ? '#FF6B00' : 'var(--text-muted)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <mod.icon size={20} />
                  </div>
                  <div style={{ position: 'relative', zIndex: 1, minWidth: 0, flex: 1 }}>
                    <div style={{ fontSize: 15.5, fontWeight: 700, color: 'var(--text-main)' }}>
                      {mod.tabLabel}
                    </div>
                    <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 2 }}>
                      {mod.steps[0]}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Animated Detail Card */}
          <div className="lp-card" onMouseMove={handleSpotlightMove} style={{ justifyContent: 'space-between' }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: 18 }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 14,
                      background: 'rgba(255, 107, 0, 0.14)',
                      border: '1px solid rgba(255, 107, 0, 0.28)',
                      color: '#FF6B00',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <current.icon size={22} />
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 700, color: '#FF6B00', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    {current.tabLabel}
                  </span>
                </div>

                <div>
                  <h3 style={{ fontSize: 22, fontWeight: 800, color: 'var(--text-main)', marginBottom: 8 }}>
                    {current.title}
                  </h3>
                  <p style={{ fontSize: 15, color: 'var(--text-muted)', lineHeight: 1.55, margin: 0 }}>
                    {current.summary}
                  </p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 4 }}>
                  {current.steps.map((step) => (
                    <div
                      key={step}
                      className="metric-tile"
                      style={{
                        padding: '12px 14px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                      }}
                    >
                      <CheckCircle2 size={17} color="#10B981" style={{ flexShrink: 0 }} />
                      <span style={{ fontSize: 14, color: 'var(--text-main)', fontWeight: 500 }}>{step}</span>
                    </div>
                  ))}
                </div>

                <div style={{ marginTop: 'auto', paddingTop: 6 }}>
                  {current.ctaHref ? (
                    <a href={current.ctaHref} className="btn-landing-primary" style={{ width: '100%' }}>
                      {current.ctaLabel} <ArrowRight size={17} />
                    </a>
                  ) : (
                    <button type="button" onClick={onAction} className="btn-landing-primary" style={{ width: '100%' }}>
                      {current.ctaLabel} <ArrowRight size={17} />
                    </button>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
