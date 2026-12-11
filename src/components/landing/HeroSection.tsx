import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Calculator, CheckCircle2, Zap, FileText, Building2 } from 'lucide-react';

interface HeroSectionProps {
  onLogin: () => void;
  onRegister: () => void;
  onJumpToModule?: (moduleId: string) => void;
}

type PreviewTab = 'obra' | 'eletrica' | 'pdf';

export function HeroSection({ onRegister, onJumpToModule }: HeroSectionProps) {
  const [previewTab, setPreviewTab] = useState<PreviewTab>('obra');

  return (
    <section
      className="landing-section"
      style={{
        paddingTop: '116px',
        paddingBottom: '76px',
      }}
    >
      <div className="landing-container">
        <div className="hero-split-grid">
          {/* Left Column: Editorial Headline & Direct Value */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="lp-eyebrow"
            >
              <span className="lp-eyebrow-line" />
              <span>Plataforma para Construção Civil</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
              style={{
                fontSize: 'clamp(32px, 4.4vw, 48px)',
                fontWeight: 800,
                letterSpacing: '-0.035em',
                lineHeight: 1.09,
                color: 'var(--text-main)',
                marginBottom: 18,
              }}
            >
              Controle cada etapa, custo e cálculo da sua obra.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              style={{
                fontSize: 'clamp(15.5px, 1.7vw, 17.5px)',
                color: 'var(--text-muted)',
                lineHeight: 1.6,
                maxWidth: 530,
                margin: '0 0 28px 0',
              }}
            >
              Acompanhe orçamento, cronograma, mais de 80 calculadoras técnicas, dimensionamento elétrico NBR 5410 e orçamentos em PDF no mesmo sistema.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              style={{
                display: 'flex',
                gap: 12,
                flexWrap: 'wrap',
                marginBottom: 34,
              }}
            >
              <button
                type="button"
                onClick={onRegister}
                className="btn-landing-primary"
              >
                Criar conta gratuita <ArrowRight size={16} />
              </button>
              <a
                href="/calculadoras"
                className="btn-landing-secondary"
              >
                <Calculator size={16} color="var(--color-primary)" /> Abrir calculadoras
              </a>
            </motion.div>

            {/* Technical Reference Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.18 }}
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                gap: 14,
                paddingTop: 22,
                borderTop: '1px solid var(--border-subtle)',
                maxWidth: 520,
              }}
            >
              <button
                type="button"
                onClick={() => onJumpToModule?.('calculadoras')}
                style={{ background: 'none', border: 'none', textAlign: 'left', padding: 0, cursor: 'pointer' }}
              >
                <span className="mono-num" style={{ display: 'block', fontSize: 17, fontWeight: 700, color: 'var(--text-main)' }}>
                  +80
                </span>
                <span style={{ fontSize: 12.5, color: 'var(--text-muted)', display: 'block', marginTop: 2 }}>
                  Calculadoras técnicas
                </span>
              </button>

              <button
                type="button"
                onClick={() => setPreviewTab('eletrica')}
                style={{
                  background: 'none',
                  border: 'none',
                  borderLeft: '1px solid var(--border-subtle)',
                  paddingLeft: 14,
                  textAlign: 'left',
                  cursor: 'pointer',
                }}
              >
                <span className="mono-num" style={{ display: 'block', fontSize: 17, fontWeight: 700, color: 'var(--text-main)' }}>
                  NBR 5410
                </span>
                <span style={{ fontSize: 12.5, color: 'var(--text-muted)', display: 'block', marginTop: 2 }}>
                  Fios e disjuntores
                </span>
              </button>

              <button
                type="button"
                onClick={() => setPreviewTab('pdf')}
                style={{
                  background: 'none',
                  border: 'none',
                  borderLeft: '1px solid var(--border-subtle)',
                  paddingLeft: 14,
                  textAlign: 'left',
                  cursor: 'pointer',
                }}
              >
                <span className="mono-num" style={{ display: 'block', fontSize: 17, fontWeight: 700, color: 'var(--text-main)' }}>
                  PDF
                </span>
                <span style={{ fontSize: 12.5, color: 'var(--text-muted)', display: 'block', marginTop: 2 }}>
                  Orçamentos com sua marca
                </span>
              </button>
            </motion.div>
          </div>

          {/* Right Column: Interactive Product Preview Frame */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lp-card"
            style={{ padding: 20, gap: 16 }}
          >
            {/* Preview Top Bar */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, paddingBottom: 14, borderBottom: '1px solid var(--border-subtle)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                <div style={{ width: 34, height: 34, borderRadius: 10, background: 'var(--color-primary-alpha)', border: '1px solid var(--border-glow)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Building2 size={17} />
                </div>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-main)' }}>Residência Jardim Europa</div>
                  <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Exemplo de painel ativo no app</div>
                </div>
              </div>
              <span className="status-chip status-active" style={{ fontSize: 11, flexShrink: 0 }}>
                Em andamento
              </span>
            </div>

            {/* Interactive Preview Tabs */}
            <div className="hide-scrollbar" style={{ display: 'flex', gap: 4, padding: 4, borderRadius: 10, background: 'var(--surface-tile-bg)', border: '1px solid var(--surface-tile-border)', overflowX: 'auto' }}>
              {([
                { id: 'obra', label: 'Visão da Obra', icon: Building2 },
                { id: 'eletrica', label: 'NBR 5410', icon: Zap },
                { id: 'pdf', label: 'Orçamento PDF', icon: FileText },
              ] as const).map((tab) => {
                const active = previewTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setPreviewTab(tab.id)}
                    style={{
                      flex: '1 0 auto',
                      position: 'relative',
                      padding: '7px 8px',
                      borderRadius: 8,
                      border: 'none',
                      background: 'transparent',
                      color: active ? 'var(--text-main)' : 'var(--text-muted)',
                      fontSize: 11.5,
                      fontWeight: 600,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 5,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {active && (
                      <motion.span
                        layoutId="hero-preview-tab"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        style={{
                          position: 'absolute',
                          inset: 0,
                          borderRadius: 8,
                          background: 'var(--bg-surface-solid)',
                          border: '1px solid var(--surface-card-border)',
                          zIndex: 0,
                        }}
                      />
                    )}
                    <tab.icon size={13} style={{ position: 'relative', zIndex: 1, color: active ? 'var(--color-primary)' : 'currentColor' }} />
                    <span style={{ position: 'relative', zIndex: 1 }}>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Preview Content */}
            <AnimatePresence mode="wait">
              {previewTab === 'obra' && (
                <motion.div
                  key="obra"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
                >
                  <div className="metric-tile" style={{ padding: 14 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                      <span style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-muted)' }}>Avanço físico geral</span>
                      <span className="mono-num" style={{ fontSize: 15, fontWeight: 700, color: 'var(--color-primary)' }}>68%</span>
                    </div>
                    <div style={{ height: 6, borderRadius: 3, background: 'var(--bg-elevated)', overflow: 'hidden' }}>
                      <div style={{ width: '68%', height: '100%', background: 'var(--color-primary-gradient)', borderRadius: 3 }} />
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 8 }}>
                    <div className="metric-tile" style={{ padding: '10px 12px' }}>
                      <span style={{ fontSize: 11, color: 'var(--text-muted)', display: 'block', marginBottom: 3 }}>Orçado</span>
                      <span className="mono-num" style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--text-main)' }}>R$ 240.000</span>
                    </div>
                    <div className="metric-tile" style={{ padding: '10px 12px' }}>
                      <span style={{ fontSize: 11, color: 'var(--text-muted)', display: 'block', marginBottom: 3 }}>Realizado</span>
                      <span className="mono-num" style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--text-main)' }}>R$ 162.400</span>
                    </div>
                    <div className="metric-tile" style={{ padding: '10px 12px' }}>
                      <span style={{ fontSize: 11, color: 'var(--text-muted)', display: 'block', marginBottom: 3 }}>Saldo</span>
                      <span className="mono-num" style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--color-success)' }}>R$ 77.600</span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {[
                      { name: 'Reboco interno e contrapiso', status: 'Concluído', ok: true },
                      { name: 'Infraestrutura elétrica e hidráulica', status: 'Em execução', ok: false },
                    ].map((stage) => (
                      <div key={stage.name} className="metric-tile" style={{ padding: '10px 12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
                          <CheckCircle2 size={15} color={stage.ok ? 'var(--color-success)' : 'var(--color-primary)'} style={{ flexShrink: 0 }} />
                          <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-main)' }}>{stage.name}</span>
                        </div>
                        <span style={{ fontSize: 11, fontWeight: 600, color: stage.ok ? 'var(--color-success)' : 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                          {stage.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {previewTab === 'eletrica' && (
                <motion.div
                  key="eletrica"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
                >
                  <div className="metric-tile" style={{ padding: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                    <div>
                      <span style={{ fontSize: 11, color: 'var(--text-muted)', display: 'block' }}>Circuito selecionado</span>
                      <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-main)' }}>Chuveiro Pressurizado • 7.500W</span>
                    </div>
                    <span className="mono-num" style={{ fontSize: 12, fontWeight: 700, color: 'var(--color-primary)', padding: '4px 8px', borderRadius: 6, background: 'var(--color-primary-alpha)' }}>
                      220V • 22m
                    </span>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 8 }}>
                    <div className="metric-tile" style={{ padding: 12 }}>
                      <span style={{ fontSize: 11, color: 'var(--text-muted)', display: 'block', marginBottom: 3 }}>Cabo mínimo</span>
                      <span className="mono-num" style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-main)' }}>6,0 mm²</span>
                    </div>
                    <div className="metric-tile" style={{ padding: 12 }}>
                      <span style={{ fontSize: 11, color: 'var(--text-muted)', display: 'block', marginBottom: 3 }}>Disjuntor DIN</span>
                      <span className="mono-num" style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-main)' }}>40 A</span>
                    </div>
                    <div className="metric-tile" style={{ padding: 12 }}>
                      <span style={{ fontSize: 11, color: 'var(--text-muted)', display: 'block', marginBottom: 3 }}>Queda tensão</span>
                      <span className="mono-num" style={{ fontSize: 15, fontWeight: 700, color: 'var(--color-success)' }}>1,8%</span>
                    </div>
                  </div>

                  <div className="metric-tile" style={{ padding: '10px 12px', fontSize: 12.5, color: 'var(--text-muted)' }}>
                    Corrente calculada de <strong className="mono-num" style={{ color: 'var(--text-main)' }}>34,1 A</strong> com conexão direta via conector apropriado.
                  </div>
                </motion.div>
              )}

              {previewTab === 'pdf' && (
                <motion.div
                  key="pdf"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
                >
                  <div className="metric-tile" style={{ padding: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <span style={{ fontSize: 11, color: 'var(--text-muted)', display: 'block' }}>Proposta Comercial #104</span>
                      <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-main)' }}>Reforma Cozinha & Área Gourmet</span>
                    </div>
                    <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--color-primary)' }}>PDF pronto</span>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {[
                      { item: 'Assentamento porcelanato (38 m²)', value: 'R$ 5.320,00' },
                      { item: 'Rede elétrica e tomadas 20A', value: 'R$ 4.180,00' },
                      { item: 'Pintura acrílica e massa corrida', value: 'R$ 3.650,00' },
                    ].map((row) => (
                      <div key={row.item} className="metric-tile" style={{ padding: '9px 12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                        <span style={{ fontSize: 12.5, color: 'var(--text-main)' }}>{row.item}</span>
                        <span className="mono-num" style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-main)', whiteSpace: 'nowrap' }}>{row.value}</span>
                      </div>
                    ))}
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 6, borderTop: '1px solid var(--border-subtle)' }}>
                    <span style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>Total com BDI e mão de obra</span>
                    <span className="mono-num" style={{ fontSize: 16, fontWeight: 700, color: 'var(--color-primary)' }}>R$ 13.150,00</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
