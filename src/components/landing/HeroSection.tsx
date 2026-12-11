import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Play, X, Zap, Bot, CheckCircle2, Sparkles, TrendingUp, Calculator } from 'lucide-react';

interface HeroSectionProps {
  onLogin: () => void;
  onRegister: () => void;
}

export function HeroSection({ onRegister }: HeroSectionProps) {
  const [showDemo, setShowDemo] = useState(false);

  return (
    <section
      className="landing-section"
      style={{
        minHeight: 'min(92dvh, 880px)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        paddingTop: '116px',
        paddingBottom: '64px',
        position: 'relative',
      }}
    >
      <div className="landing-container">
        <div className="hero-split-grid">
          {/* Left Column: Thesis & Action */}
          <div className="hero-left-col">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              style={{ marginBottom: 20 }}
            >
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '6px 14px',
                  borderRadius: 999,
                  border: '1px solid var(--surface-card-border)',
                  background: 'var(--surface-tile-bg)',
                  backdropFilter: 'blur(16px)',
                  fontSize: 12.5,
                  fontWeight: 600,
                  color: 'var(--text-main)',
                }}
              >
                <Sparkles size={14} color="#FF6B00" />
                <span>CentralObra 2.0</span>
                <span style={{ color: 'var(--text-muted)' }}>• IA + NBR 5410</span>
              </span>
            </motion.div>

            <motion.h1
              className="hero-title"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              Controle total da sua <span className="text-gradient">obra em um só lugar</span>
            </motion.h1>

            <motion.p
              className="hero-subtitle"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            >
              Orçamentos em PDF, mais de 80 calculadoras técnicas e gestão financeira no canteiro ou escritório.
            </motion.p>

            <motion.div
              style={{
                display: 'flex',
                gap: 12,
                flexWrap: 'wrap',
                justifyContent: 'inherit',
                marginBottom: 28,
              }}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              <button type="button" onClick={onRegister} className="btn-landing-primary">
                Começar Grátis <ArrowRight size={17} />
              </button>
              <button
                type="button"
                onClick={() => setShowDemo((v) => !v)}
                className="btn-landing-secondary"
              >
                <Play size={16} color="#FF6B00" /> {showDemo ? 'Fechar Demo' : 'Ver Demo ao Vivo'}
              </button>
            </motion.div>

            {/* Compact Trust Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.32 }}
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '12px 20px',
                justifyContent: 'inherit',
                fontSize: 13,
                fontWeight: 600,
                color: 'var(--text-muted)',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Calculator size={15} color="#10B981" /> +80 Calculadoras NBR
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <CheckCircle2 size={15} color="#3B82F6" /> 4 Perfis Especializados
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <TrendingUp size={15} color="#FF6B00" /> Web, Android & iOS
              </span>
            </motion.div>
          </div>

          {/* Right Column: Signature Interactive App Preview */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            style={{ position: 'relative' }}
          >
            <div className="mockup-window" style={{ textAlign: 'left' }}>
              <div className="mockup-header" style={{ justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                  <div className="mockup-dot red" />
                  <div className="mockup-dot yellow" />
                  <div className="mockup-dot green" />
                </div>
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    color: '#10B981',
                    background: 'rgba(16, 185, 129, 0.14)',
                    padding: '3px 10px',
                    borderRadius: 999,
                  }}
                >
                  Residência Alphaville • Em dia
                </span>
              </div>

              <div style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 16 }}>
                {/* Work Progress Block */}
                <div
                  style={{
                    padding: 16,
                    borderRadius: 16,
                    background: 'var(--surface-tile-bg)',
                    border: '1px solid var(--surface-tile-border)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 10 }}>
                    <span style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--text-muted)' }}>
                      AVANÇO FÍSICO DA OBRA
                    </span>
                    <span style={{ fontSize: 20, fontWeight: 800, color: '#FF6B00', fontVariantNumeric: 'tabular-nums' }}>
                      68%
                    </span>
                  </div>
                  <div
                    style={{
                      height: 8,
                      borderRadius: 4,
                      background: 'var(--bg-elevated)',
                      overflow: 'hidden',
                      marginBottom: 14,
                    }}
                  >
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: '68%' }}
                      transition={{ duration: 1.1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      style={{
                        height: '100%',
                        borderRadius: 4,
                        background: 'linear-gradient(90deg, #FF6B00 0%, #FFA057 100%)',
                      }}
                    />
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 8 }}>
                    <div style={{ padding: '10px 8px', borderRadius: 10, background: 'var(--bg-elevated)', textAlign: 'center' }}>
                      <span style={{ fontSize: 10, color: 'var(--text-muted)', display: 'block' }}>Orçamento</span>
                      <strong style={{ fontSize: 13, color: 'var(--text-main)', fontVariantNumeric: 'tabular-nums' }}>R$ 420k</strong>
                    </div>
                    <div style={{ padding: '10px 8px', borderRadius: 10, background: 'var(--bg-elevated)', textAlign: 'center' }}>
                      <span style={{ fontSize: 10, color: 'var(--text-muted)', display: 'block' }}>Realizado</span>
                      <strong style={{ fontSize: 13, color: '#3B82F6', fontVariantNumeric: 'tabular-nums' }}>R$ 284k</strong>
                    </div>
                    <div style={{ padding: '10px 8px', borderRadius: 10, background: 'var(--bg-elevated)', textAlign: 'center' }}>
                      <span style={{ fontSize: 10, color: 'var(--text-muted)', display: 'block' }}>Saldo</span>
                      <strong style={{ fontSize: 13, color: '#10B981', fontVariantNumeric: 'tabular-nums' }}>+R$ 136k</strong>
                    </div>
                  </div>
                </div>

                {/* Live Modules Grid */}
                <div className="grid-cols-2" style={{ gap: 12 }}>
                  <div
                    style={{
                      padding: 14,
                      borderRadius: 16,
                      background: 'linear-gradient(135deg, rgba(79, 70, 229, 0.18), rgba(30, 27, 75, 0.25))',
                      border: '1px solid rgba(99, 102, 241, 0.3)',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                      <Zap size={16} color="#F59E0B" />
                      <span style={{ fontSize: 12, fontWeight: 800, color: 'var(--text-main)' }}>NBR 5410</span>
                    </div>
                    <p style={{ fontSize: 12, color: 'var(--text-muted)', margin: 0, lineHeight: 1.4 }}>
                      Chuveiro 7.500W → <strong style={{ color: 'var(--text-main)' }}>Cabo 6mm² • 40A B</strong>
                    </p>
                  </div>

                  <div
                    style={{
                      padding: 14,
                      borderRadius: 16,
                      background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.14), rgba(6, 78, 59, 0.18))',
                      border: '1px solid rgba(16, 185, 129, 0.28)',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                      <Bot size={16} color="#10B981" />
                      <span style={{ fontSize: 12, fontWeight: 800, color: 'var(--text-main)' }}>CentralObra AI</span>
                    </div>
                    <p style={{ fontSize: 12, color: 'var(--text-muted)', margin: 0, lineHeight: 1.4 }}>
                      Nota transcrita: <strong style={{ color: 'var(--text-main)' }}>12 itens salvos</strong>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Optional Interactive Live App Preview */}
        <AnimatePresence>
          {showDemo && (
            <motion.div
              id="demo-view"
              className="mockup-window"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              style={{ width: '100%', marginTop: 40, height: 560, display: 'flex', flexDirection: 'column' }}
            >
              <div className="mockup-header" style={{ justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                  <div className="mockup-dot red" />
                  <div className="mockup-dot yellow" />
                  <div className="mockup-dot green" />
                  <span style={{ fontSize: 12, color: 'var(--text-muted)', marginLeft: 8 }}>Pré-visualização do App</span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowDemo(false)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--text-muted)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                  }}
                  aria-label="Fechar pré-visualização"
                >
                  <X size={16} />
                </button>
              </div>
              <div style={{ position: 'relative', width: '100%', flex: 1, background: 'var(--bg-base)' }}>
                <iframe
                  src="/?preview=true"
                  style={{ width: '100%', height: '100%', border: 'none' }}
                  title="Interface do Aplicativo CentralObra"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
