import { useState } from 'react';
import { LayoutTextFlip } from '../ui/LayoutTextFlip';
import { motion } from 'framer-motion';
import { Calculator, Ruler, PaintRoller, Hammer, Zap, ArrowRight, Layers } from 'lucide-react';

const samples = [
  {
    id: 'alvenaria',
    label: 'Alvenaria',
    input: 'Parede 25 m² • Bloco 9×19×19',
    outputs: [
      { name: 'Tijolos (+10% perda)', val: '688 un' },
      { name: 'Argamassa assentamento', val: '450 kg' },
      { name: 'Cimento CP-II (50kg)', val: '2 sacos' },
    ],
  },
  {
    id: 'concreto',
    label: 'Concreto',
    input: 'Laje 3,5 m³ • Fck 25 MPa',
    outputs: [
      { name: 'Cimento (50kg)', val: '25 sacos' },
      { name: 'Areia média lavada', val: '2,1 m³' },
      { name: 'Brita 1', val: '2,8 m³' },
    ],
  },
  {
    id: 'eletrica',
    label: 'Elétrica NBR',
    input: 'Chuveiro 7.500W • 220V • 22m',
    outputs: [
      { name: 'Cabo Flexível 750V', val: '6,0 mm²' },
      { name: 'Disjuntor DIN', val: '40A Curva B' },
      { name: 'Queda de tensão', val: '1,42% ✓' },
    ],
  },
  {
    id: 'piso',
    label: 'Porcelanato',
    input: 'Ambiente 42 m² • Junta 2mm',
    outputs: [
      { name: 'Revestimento (+10%)', val: '46,2 m²' },
      { name: 'Argamassa AC-III (20kg)', val: '12 sacos' },
      { name: 'Rejunte acrílico', val: '14 kg' },
    ],
  },
];

const categories = [
  {
    icon: <Ruler size={20} />,
    title: 'Estrutura & Concreto',
    desc: 'Traços, sapatas e alvenaria.',
    color: '#3B82F6',
  },
  {
    icon: <PaintRoller size={20} />,
    title: 'Acabamentos & Pisos',
    desc: 'Porcelanato, argamassa e tintas.',
    color: '#10B981',
  },
  {
    icon: <Zap size={20} />,
    title: 'Elétrica & Hidráulica',
    desc: 'Fios NBR 5410, chuveiros e tubos.',
    color: '#F59E0B',
  },
  {
    icon: <Layers size={20} />,
    title: 'Gesso & Cobertura',
    desc: 'Drywall, forros e telhados.',
    color: '#8B5CF6',
  },
];

export function CalculatorLandingSection() {
  const [selectedId, setSelectedId] = useState('alvenaria');
  const current = samples.find((s) => s.id === selectedId) || samples[0];

  return (
    <section className="landing-section">
      <div className="landing-container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '6px 14px',
              borderRadius: 999,
              backgroundColor: 'rgba(16, 185, 129, 0.12)',
              color: '#10B981',
              border: '1px solid rgba(16, 185, 129, 0.25)',
              fontSize: 13,
              fontWeight: 700,
              marginBottom: 16,
            }}
          >
            <Hammer size={14} /> 100% Gratuito para Todos
          </div>

          <LayoutTextFlip
            text="Cálculos precisos para"
            words={['Alvenaria', 'Pisos', 'Drywall', 'Fios NBR', 'Concreto', 'Pintura']}
          />
          <p className="landing-section-subtitle" style={{ marginTop: 16 }}>
            Quantifique insumos em segundos com margem técnica e exporte direto para compras.
          </p>
        </motion.div>

        <div className="bento-grid" style={{ alignItems: 'stretch' }}>
          {/* Interactive Preview Card */}
          <motion.div
            className="landing-card col-span-7"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 20 }}>
              {samples.map((item) => {
                const active = item.id === selectedId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    style={{
                      padding: '8px 14px',
                      borderRadius: 999,
                      fontSize: 13,
                      fontWeight: 700,
                      border: active ? '1px solid rgba(255, 107, 0, 0.5)' : '1px solid var(--surface-tile-border)',
                      background: active ? 'var(--color-primary-alpha)' : 'var(--surface-tile-bg)',
                      color: active ? 'var(--color-primary)' : 'var(--text-muted)',
                      cursor: 'pointer',
                    }}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div
              style={{
                padding: '12px 16px',
                borderRadius: 14,
                background: 'var(--surface-tile-bg)',
                border: '1px solid var(--surface-tile-border)',
                marginBottom: 16,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 8,
                flexWrap: 'wrap',
              }}
            >
              <span style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600 }}>SIMULAÇÃO DE ENTRADA</span>
              <strong style={{ fontSize: 13.5, color: 'var(--text-main)' }}>{current.input}</strong>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
              {current.outputs.map((out) => (
                <div
                  key={out.name}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '12px 14px',
                    borderRadius: 12,
                    background: 'var(--surface-tile-bg)',
                    border: '1px solid var(--surface-tile-border)',
                  }}
                >
                  <span style={{ fontSize: 13.5, color: 'var(--text-muted)', fontWeight: 500 }}>{out.name}</span>
                  <strong style={{ fontSize: 14.5, color: 'var(--text-main)', fontVariantNumeric: 'tabular-nums' }}>
                    {out.val}
                  </strong>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 22 }}>
              <button
                type="button"
                onClick={() => (window.location.href = '/calculadoras')}
                className="btn-landing-primary"
                style={{ width: '100%' }}
              >
                <Calculator size={17} /> Abrir +80 Calculadoras Grátis <ArrowRight size={16} />
              </button>
            </div>
          </motion.div>

          {/* Compact 2x2 Category Grid */}
          <div className="col-span-5 grid-cols-2" style={{ gap: 16 }}>
            {categories.map((cat, idx) => (
              <motion.div
                key={cat.title}
                className="landing-card"
                style={{ padding: 22 }}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
              >
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 12,
                    background: `${cat.color}18`,
                    color: cat.color,
                    border: `1px solid ${cat.color}30`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 14,
                  }}
                >
                  {cat.icon}
                </div>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-main)', marginBottom: 6 }}>
                  {cat.title}
                </h3>
                <p style={{ fontSize: 13, color: 'var(--text-muted)', margin: 0, lineHeight: 1.45 }}>
                  {cat.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
