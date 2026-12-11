import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ClipboardList, Calculator, FileText, Users, ArrowRight, CheckCircle2 } from 'lucide-react';

interface WalkthroughModule {
  id: string;
  tabLabel: string;
  title: string;
  summary: string;
  steps: string[];
  ctaLabel: string;
  ctaHref?: string;
  icon: React.ComponentType<{ size?: number; color?: string }>;
  mockupTitle: string;
  mockupTag: string;
  mockupRows: { label: string; value: string; highlight?: boolean }[];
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
    mockupTitle: 'Lançamentos Recentes • Obra Principal',
    mockupTag: 'Saldo dentro da meta',
    mockupRows: [
      { label: 'Cimento CP-II (45 sacos)', value: 'R$ 1.575,00' },
      { label: 'Mão de obra — Reboco térreo', value: 'R$ 4.800,00' },
      { label: 'Saldo disponível no orçamento', value: 'R$ 77.600,00', highlight: true },
    ],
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
    mockupTitle: 'Exemplo: Alvenaria & Revestimento (24 m²)',
    mockupTag: 'Margem +10%',
    mockupRows: [
      { label: 'Blocos cerâmicos 14×19×29', value: '660 un' },
      { label: 'Argamassa de assentamento', value: '8 sacos' },
      { label: 'Estimativa média de materiais', value: 'R$ 2.140,00', highlight: true },
    ],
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
    mockupTitle: 'Proposta Comercial • Cliente Aprovado',
    mockupTag: 'PDF + Logomarca',
    mockupRows: [
      { label: 'Instalação elétrica e quadro', value: 'R$ 3.900,00' },
      { label: 'Troca de disjuntores e aterramento', value: 'R$ 1.450,00' },
      { label: 'Valor total da proposta', value: 'R$ 5.350,00', highlight: true },
    ],
  },
  {
    id: 'connect',
    tabLabel: 'CentralObra Connect',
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
    mockupTitle: 'Perfil Público • Destaque Regional',
    mockupTag: 'Verificado',
    mockupRows: [
      { label: 'Especialidade principal', value: 'Elétrica & Automação' },
      { label: 'Avaliações de clientes reais', value: '4,9 / 5,0' },
      { label: 'Orçamentos solicitados (mês)', value: '18 contatos', highlight: true },
    ],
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

  return (
    <section className="landing-section landing-section--tinted" id="o-que-faz">
      <div className="landing-container">
        <div className="section-header-left">
          <div className="lp-eyebrow">
            <span className="lp-eyebrow-line" />
            <span>O que a plataforma resolve</span>
          </div>
          <h2 className="landing-section-title">
            Ferramentas conectadas do planejamento à entrega
          </h2>
          <p className="landing-section-subtitle">
            Selecione um módulo abaixo para ver como a CentralObra organiza cada etapa na prática.
          </p>
        </div>

        {/* Horizontal Segmented Tab Bar */}
        <div
          className="hide-scrollbar"
          style={{
            display: 'flex',
            gap: 8,
            marginBottom: 28,
            paddingBottom: 12,
            borderBottom: '1px solid var(--border-subtle)',
            overflowX: 'auto',
          }}
        >
          {MODULES.map((mod) => {
            const active = mod.id === current.id;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => onTabChange(mod.id)}
                style={{
                  position: 'relative',
                  padding: '10px 16px',
                  borderRadius: 10,
                  border: active ? '1px solid var(--border-strong)' : '1px solid transparent',
                  background: 'transparent',
                  color: active ? 'var(--text-main)' : 'var(--text-muted)',
                  fontSize: 13.5,
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  whiteSpace: 'nowrap',
                  flexShrink: 0,
                }}
              >
                {active && (
                  <motion.span
                    layoutId="walkthrough-pill"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      borderRadius: 10,
                      background: 'var(--surface-card-bg)',
                      boxShadow: 'inset 0 1px 0 var(--surface-card-highlight)',
                      zIndex: 0,
                    }}
                  />
                )}
                <mod.icon size={15} color={active ? 'var(--color-primary)' : 'currentColor'} />
                <span style={{ position: 'relative', zIndex: 1 }}>{mod.tabLabel}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="showcase-grid"
          >
            {/* Left: Sequential Workflow & Direct Action */}
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 22 }}>
              <div>
                <h3 style={{ fontSize: 'clamp(21px, 2.5vw, 26px)', fontWeight: 700, color: 'var(--text-main)', marginBottom: 10 }}>
                  {current.title}
                </h3>
                <p style={{ fontSize: 15, color: 'var(--text-muted)', lineHeight: 1.6, margin: 0 }}>
                  {current.summary}
                </p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {current.steps.map((step, i) => (
                  <div
                    key={step}
                    className="metric-tile"
                    style={{
                      padding: '12px 14px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 12,
                    }}
                  >
                    <span
                      className="mono-num"
                      style={{
                        fontSize: 11,
                        fontWeight: 700,
                        color: 'var(--color-primary)',
                        background: 'var(--color-primary-alpha)',
                        padding: '3px 7px',
                        borderRadius: 6,
                        flexShrink: 0,
                      }}
                    >
                      0{i + 1}
                    </span>
                    <span style={{ fontSize: 13.5, color: 'var(--text-main)', fontWeight: 500 }}>{step}</span>
                  </div>
                ))}
              </div>

              <div>
                {current.ctaHref ? (
                  <a href={current.ctaHref} className="btn-landing-primary">
                    {current.ctaLabel} <ArrowRight size={16} />
                  </a>
                ) : (
                  <button type="button" onClick={onAction} className="btn-landing-primary">
                    {current.ctaLabel} <ArrowRight size={16} />
                  </button>
                )}
              </div>
            </div>

            {/* Right: Module Preview Panel */}
            <div className="lp-card" style={{ justifyContent: 'space-between', gap: 18 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, paddingBottom: 14, borderBottom: '1px solid var(--border-subtle)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 10,
                      background: 'var(--color-primary-alpha)',
                      border: '1px solid var(--border-glow)',
                      color: 'var(--color-primary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <current.icon size={18} />
                  </div>
                  <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-main)' }}>
                    {current.mockupTitle}
                  </span>
                </div>
                <span className="status-chip status-active" style={{ fontSize: 11, flexShrink: 0 }}>
                  <CheckCircle2 size={12} /> {current.mockupTag}
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {current.mockupRows.map((row) => (
                  <div
                    key={row.label}
                    className="metric-tile"
                    style={{
                      padding: '14px 16px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 12,
                      borderColor: row.highlight ? 'var(--border-glow)' : undefined,
                    }}
                  >
                    <span style={{ fontSize: 13.5, color: row.highlight ? 'var(--text-main)' : 'var(--text-muted)', fontWeight: row.highlight ? 600 : 500 }}>
                      {row.label}
                    </span>
                    <span
                      className="mono-num"
                      style={{
                        fontSize: 14,
                        fontWeight: 700,
                        color: row.highlight ? 'var(--color-primary)' : 'var(--text-main)',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>

              <div style={{ fontSize: 12, color: 'var(--text-muted)', paddingTop: 10, borderTop: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
                <span>Sincronizado entre celular e navegador</span>
                <span className="mono-num" style={{ color: 'var(--text-main)' }}>PWA Offline ativo</span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
