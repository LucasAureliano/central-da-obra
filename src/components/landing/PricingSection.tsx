import React from 'react';
import { motion } from 'framer-motion';
import { Check, Crown, Building2 } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { PLANS_CONFIG } from '../../config/plans';

interface PricingSectionProps {
  onSubscribe: () => void;
  billingCycle?: 'mensal' | 'anual';
  setBillingCycle?: (cycle: 'mensal' | 'anual') => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({
  onSubscribe,
  billingCycle: propBillingCycle,
  setBillingCycle: propSetBillingCycle,
}) => {
  const [internalBillingCycle, setInternalBillingCycle] = React.useState<'mensal' | 'anual'>('mensal');
  const billingCycle = propBillingCycle ?? internalBillingCycle;
  const setBillingCycle = propSetBillingCycle ?? setInternalBillingCycle;
  const { profile } = useAuth();
  const role = profile?.role || 'owner';

  const rolePlans = PLANS_CONFIG[role];
  const starterMonthly = rolePlans.starter ? rolePlans.starter.monthlyPrice : 29.9;
  const starterYearly = rolePlans.starter ? rolePlans.starter.yearlyPrice / 12 : 24.9;
  const proMonthly = rolePlans.pro ? rolePlans.pro.monthlyPrice : 49.9;
  const proYearly = rolePlans.pro ? rolePlans.pro.yearlyPrice / 12 : 39.9;
  const businessMonthly = rolePlans.business ? rolePlans.business.monthlyPrice : 99.9;
  const businessYearly = rolePlans.business ? rolePlans.business.yearlyPrice / 12 : 79.9;

  const formatMoney = (v: number) => v.toFixed(2).replace('.', ',');

  return (
    <section className="landing-section landing-section--tinted" id="planos">
      <div className="landing-container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 20, marginBottom: 40 }}>
          <div className="section-header-left" style={{ marginBottom: 0 }}>
            <div className="lp-eyebrow">
              <span className="lp-eyebrow-line" />
              <span>Planos e valores</span>
            </div>
            <h2 className="landing-section-title">
              Comece grátis e escale quando precisar
            </h2>
            <p className="landing-section-subtitle">
              Sem fidelidade no plano mensal. Troque de plano ou cancele direto no menu do app.
            </p>
          </div>

          <div
            style={{
              display: 'inline-flex',
              background: 'var(--surface-tile-bg)',
              padding: 4,
              borderRadius: 12,
              border: '1px solid var(--surface-card-border)',
            }}
          >
            {(['mensal', 'anual'] as const).map((cycle) => {
              const active = billingCycle === cycle;
              return (
                <button
                  key={cycle}
                  type="button"
                  onClick={() => setBillingCycle(cycle)}
                  style={{
                    position: 'relative',
                    padding: '8px 16px',
                    borderRadius: 9,
                    fontSize: 13.5,
                    fontWeight: 600,
                    border: 'none',
                    background: 'transparent',
                    color: active ? '#FFF' : 'var(--text-muted)',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                  }}
                >
                  {active && (
                    <motion.span
                      layoutId="billing-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      style={{
                        position: 'absolute',
                        inset: 0,
                        borderRadius: 9,
                        background: 'var(--color-primary-gradient)',
                        zIndex: 0,
                      }}
                    />
                  )}
                  <span style={{ position: 'relative', zIndex: 1 }}>
                    {cycle === 'mensal' ? 'Mensal' : 'Anual'}
                  </span>
                  {cycle === 'anual' && (
                    <span
                      className="mono-num"
                      style={{
                        position: 'relative',
                        zIndex: 1,
                        backgroundColor: active ? 'rgba(255,255,255,0.22)' : 'var(--color-success-bg)',
                        color: active ? '#FFF' : 'var(--color-success)',
                        padding: '2px 6px',
                        borderRadius: 6,
                        fontSize: 10.5,
                        fontWeight: 700,
                      }}
                    >
                      -20%
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="pricing-grid">
          {/* FREE */}
          <div className="lp-card">
            <h3 style={{ fontSize: 18, fontWeight: 700, color: 'var(--text-main)' }}>Gratuito</h3>
            <p style={{ fontSize: 13.5, color: 'var(--text-muted)', marginTop: 4, marginBottom: 18 }}>
              Para testar e organizar 1 obra.
            </p>
            <div style={{ marginBottom: 20 }}>
              <span className="mono-num" style={{ fontSize: 30, fontWeight: 700, color: 'var(--text-main)' }}>
                R$ 0
              </span>
              <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>/mês</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
              {['1 Obra Ativa', 'Calculadoras Básicas', 'Financeiro Simples', 'PDF com Logomarca'].map((f) => (
                <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Check size={15} color="var(--text-muted)" style={{ flexShrink: 0 }} />
                  <span style={{ fontSize: 13.5, color: 'var(--text-main)' }}>{f}</span>
                </div>
              ))}
            </div>
            <button
              type="button"
              className="btn-landing-secondary"
              style={{ width: '100%', marginTop: 24, height: 42 }}
              onClick={onSubscribe}
            >
              Começar Grátis
            </button>
          </div>

          {/* BASIC */}
          <div className="lp-card">
            <h3 style={{ fontSize: 18, fontWeight: 700, color: 'var(--text-main)' }}>Básico</h3>
            <p style={{ fontSize: 13.5, color: 'var(--text-muted)', marginTop: 4, marginBottom: 18 }}>
              Para reformas e serviços recorrentes.
            </p>
            <div style={{ marginBottom: 20 }}>
              <span className="mono-num" style={{ fontSize: 28, fontWeight: 700, color: 'var(--text-main)' }}>
                R$ {formatMoney(billingCycle === 'anual' ? starterYearly : starterMonthly)}
              </span>
              <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>/mês</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
              {['3 Obras Simultâneas', '15 Orçamentos / mês', '30 Clientes no CRM', 'Selo Verificado Connect'].map((f) => (
                <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Check size={15} color="#608BB8" style={{ flexShrink: 0 }} />
                  <span style={{ fontSize: 13.5, color: 'var(--text-main)' }}>{f}</span>
                </div>
              ))}
            </div>
            <button
              type="button"
              className="btn-landing-secondary"
              style={{ width: '100%', marginTop: 24, height: 42 }}
              onClick={onSubscribe}
            >
              Assinar Básico
            </button>
          </div>

          {/* PRO */}
          <div
            className="lp-card"
            style={{
              border: '1px solid rgba(217, 119, 69, 0.45)',
              background:
                'linear-gradient(180deg, rgba(217, 119, 69, 0.08) 0%, transparent 45%), var(--surface-card-bg)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
              <h3 style={{ fontSize: 19, fontWeight: 800, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: 6 }}>
                PRO <Crown size={16} color="var(--color-primary)" />
              </h3>
              <span
                style={{
                  background: 'var(--color-primary-alpha)',
                  border: '1px solid var(--border-glow)',
                  color: 'var(--color-primary)',
                  padding: '3px 8px',
                  borderRadius: 6,
                  fontSize: 11,
                  fontWeight: 700,
                }}
              >
                Recomendado
              </span>
            </div>
            <p style={{ fontSize: 13.5, color: 'var(--text-muted)', marginTop: 4, marginBottom: 18 }}>
              Uso completo com leitura de notas, PDF e destaque.
            </p>
            <div style={{ marginBottom: 20 }}>
              <span className="mono-num" style={{ fontSize: 30, fontWeight: 700, color: 'var(--text-main)' }}>
                R$ {formatMoney(billingCycle === 'anual' ? proYearly : proMonthly)}
              </span>
              <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>/mês</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
              {[
                '10 Obras + PDF White-Label',
                'Orçamentos Ilimitados',
                'Assistente + Leitura de Notas',
                'Destaque no Radar Connect',
              ].map((f) => (
                <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Check size={15} color="var(--color-success)" style={{ flexShrink: 0 }} />
                  <span style={{ fontSize: 13.5, color: 'var(--text-main)', fontWeight: 600 }}>{f}</span>
                </div>
              ))}
            </div>
            <button
              type="button"
              className="btn-landing-primary"
              style={{ width: '100%', marginTop: 24, height: 42 }}
              onClick={onSubscribe}
            >
              Assinar PRO
            </button>
          </div>

          {/* BUSINESS */}
          <div className="lp-card">
            <h3 style={{ fontSize: 18, fontWeight: 700, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: 6 }}>
              Business <Building2 size={16} color="#C99542" />
            </h3>
            <p style={{ fontSize: 13.5, color: 'var(--text-muted)', marginTop: 4, marginBottom: 18 }}>
              Para construtoras e escritórios.
            </p>
            <div style={{ marginBottom: 20 }}>
              <span className="mono-num" style={{ fontSize: 28, fontWeight: 700, color: 'var(--text-main)' }}>
                R$ {formatMoney(billingCycle === 'anual' ? businessYearly : businessMonthly)}
              </span>
              <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>/mês</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
              {[
                'Obras Ilimitadas',
                'Equipes e Permissões',
                'BI Curva S & DRE por Obra',
                'Posição TOP 1 Regional',
              ].map((f) => (
                <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Check size={15} color="#C99542" style={{ flexShrink: 0 }} />
                  <span style={{ fontSize: 13.5, color: 'var(--text-main)' }}>{f}</span>
                </div>
              ))}
            </div>
            <button
              type="button"
              className="btn-landing-secondary"
              style={{ width: '100%', marginTop: 24, height: 42 }}
              onClick={onSubscribe}
            >
              Assinar Business
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
